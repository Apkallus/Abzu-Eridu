[文档](https://www.kernel.org/doc/html/latest/core-api/mm-api.html)

[源码](https://elixir.bootlin.com/linux/v7.3.4/source/mm/filemap.c)


## ssize_t __generic_file_write_iter()

```c
/**
 * __generic_file_write_iter - 将数据写入文件
 * @iocb:	IO 状态结构（文件、偏移等）
 * @from:	包含要写入数据的 iov_iter
 *
 * 此函数完成将数据实际写入文件所需的全部工作。它执行所有基本检查，
 * 从文件中移除 SUID，更新修改时间，并根据我们执行直接 IO 还是标准
 * 缓冲写入来调用适当的子程序。
 *
 * 它期望已获取 i_rwsem，除非我们在块设备或类似完全不需要锁定的
 * 对象上工作。
 *
 * 此函数*不*负责在 O_SYNC 写入时同步数据。调用者必须处理它。
 * 这主要是因为我们希望避免在 i_rwsem 下进行同步。
 *
 * 返回值：
 * * 写入的字节数，即使是截断写入
 * * 如果完全没有写入数据，则为负错误码
 */
ssize_t __generic_file_write_iter(struct kiocb *iocb, struct iov_iter *from)
{
	struct file *file = iocb->ki_filp;
	struct address_space *mapping = file->f_mapping;
	struct inode *inode = mapping->host;
	ssize_t ret;

	ret = file_remove_privs(file);
	if (ret)
		return ret;

	ret = file_update_time(file);
	if (ret)
		return ret;

	if (iocb->ki_flags & IOCB_DIRECT) {
		ret = generic_file_direct_write(iocb, from);
		/*
		 * 如果写入未完全完成，则回退到缓冲写入。例如，某些
		 * 文件系统对写入空洞就是这样处理的。对于 DAX 文件，
		 * 缓冲写入不会成功（即使成功，DAX 也无法正确处理
		 * 脏页缓存页）。
		 */
		if (ret < 0 || !iov_iter_count(from) || IS_DAX(inode))
			return ret;
		return direct_write_fallback(iocb, from, ret,
				generic_perform_write(iocb, from));
	}

	return generic_perform_write(iocb, from);
}
EXPORT_SYMBOL(__generic_file_write_iter);
```

代码链
1. `file_remove_privs`
2. `file_remove_privs_flags`
3. `dentry_needs_remove_privs`
4. `setattr_should_drop_suidgid`   
	当能力位不拥有 `CAP_FSETID` 时，清除 suid
	- root 写入后，文件保持 suid
	- 普通用户写入后，suid 位被移除