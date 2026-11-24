https://elixir.bootlin.com/linux/v7.3.1/source/fs/inode.c

## int file_remove_privs()

```c
/**
 * file_remove_privs - 移除特殊文件权限（suid、capabilities）
 * @file: 要从中移除权限的文件
 *
 * 当文件通过写入或截断被修改时，确保移除特殊文件权限。
 *
 * 返回值：成功时返回 0，失败时返回负 errno。
 */
int file_remove_privs(struct file *file)
{
	return file_remove_privs_flags(file, 0);
}
EXPORT_SYMBOL(file_remove_privs);
```

## static int file_remove_privs_flags()

```c
static int file_remove_privs_flags(struct file *file, unsigned int flags)
{
	struct dentry *dentry = file_dentry(file);
	struct inode *inode = file_inode(file);
	int error = 0;
	int kill;

	if (IS_NOSEC(inode) || !S_ISREG(inode->i_mode))
		return 0;

	kill = dentry_needs_remove_privs(file_mnt_idmap(file), dentry);
	if (kill < 0)
		return kill;

	if (kill) {
		if (flags & IOCB_NOWAIT)
			return -EAGAIN;

		error = __remove_privs(file_mnt_idmap(file), dentry, kill);
	}

	if (!error)
		inode_has_no_xattr(inode);
	return error;
}
```

## int dentry_needs_remove_privs()

```c
/*
 * 返回 notify_change() 需要执行的更改掩码，这些更改是为响应写入或截断而需要完成的。
 * 如果无需更改任何内容，则返回 0。
 * 出错时返回负值（应拒绝该更改）。
 */
int dentry_needs_remove_privs(struct mnt_idmap *idmap,
			      struct dentry *dentry)
{
	struct inode *inode = d_inode(dentry);
	int mask = 0;
	int ret;

	if (IS_NOSEC(inode))
		return 0;

	mask = setattr_should_drop_suidgid(idmap, inode);
	ret = security_inode_need_killpriv(dentry);
	if (ret < 0)
		return ret;
	if (ret)
		mask |= ATTR_KILL_PRIV;
	return mask;
}
```