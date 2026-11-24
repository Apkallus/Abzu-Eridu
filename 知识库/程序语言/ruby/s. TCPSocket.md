https://docs.ruby-lang.org/en/master/TCPSocket.html

# TCPSocket

TCP/IP 客户端套接字。

```rb
require 'socket'

s = TCPSocket.new 'localhost', 2000

while line = s.gets # Read lines from socket
  puts line         # and print them
end

s.close             # close socket when done
```

## Public Class Methods

### new() 

```rb
new(remote_host, remote_port, local_host=nil, local_port=nil, resolv_timeout: nil, connect_timeout: nil, open_timeout: nil, fast_fallback: true) 
```

打开一个 TCP 连接，连接到 `remote_host` 的 `remote_port`。如果指定了 `local_host` 和 `local_port`，则在本地端使用这些参数来建立连接。