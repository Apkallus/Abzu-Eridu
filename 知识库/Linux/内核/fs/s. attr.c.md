https://elixir.bootlin.com/linux/v7.3.1/source/fs/attr.c

## int setattr_should_drop_suidgid()

```c
/**
 * setattr_should_drop_suidgid - 确定是否需要移除 set{g,u}id 位
 * @idmap:	找到 @inode 的挂载点的 idmap
 * @inode:	要检查的 inode
 *
 * 此函数确定是否需要移除 set{g,u}id 位。
 * 如果需要移除 setuid 位，则返回 ATTR_KILL_SUID。如果需要移除
 * setgid 位，则返回 ATTR_KILL_SGID。如果需要同时移除两个
 * set{g,u}id 位，则返回两个标志对应的掩码。
 *
 * 返回值：一个 ATTR_KILL_S{G,U}ID 掩码，指示要移除哪些 setid 位
 * （如果有），否则返回 0。
 */
int setattr_should_drop_suidgid(struct mnt_idmap *idmap,
				struct inode *inode)
{
	umode_t mode = inode->i_mode;
	int kill = 0;

	/* suid 总是必须被移除 */
	if (unlikely(mode & S_ISUID))
		kill = ATTR_KILL_SUID;

	kill |= setattr_should_drop_sgid(idmap, inode);

	if (unlikely(kill && !capable(CAP_FSETID) && S_ISREG(mode)))
		return kill;

	return 0;
}
EXPORT_SYMBOL(setattr_should_drop_suidgid);
```
- 当能力位不拥有 `CAP_FSETID` 时，清除 suid。