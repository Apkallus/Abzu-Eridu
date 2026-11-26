https://docs.python.org/zh-cn/3/library/sqlite3.html

# sqlite3 --- SQLite 数据库的 DB-API 2.0 接口

SQLite 是一个 C 语言库，它可以提供一种轻量级的基于磁盘的数据库，这种数据库不需要独立的服务器进程，也允许需要使用一种非标准的 SQL 查询语言来访问它。

这是一个 `optional module`。

## 教程

## 参考

### 游标对象

一个代表被用于执行 SQL 语句，并管理获取操作的上下文的 `database cursor` 的 `Cursor` 对象。

#### class sqlite3.Cursor

##### execute()

```py
execute(sql, parameters=(), /)
```

执行一条 SQL 语句，可以选择使用 “占位符” 来绑定 Python 值。