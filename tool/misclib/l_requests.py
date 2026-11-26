import requests

"""
class requests.Request(
    method: str | None = None, 
    url: _t.UriType | None = None, 
    headers: _t.HeadersType = None, 
    files: _t.FilesType = None, 
    data: _t.DataType = None, 
    params: _t.ParamsType = None, 
    auth: _t.AuthType = None, 
    cookies: RequestsCookieJar | CookieJar | dict[str, str] | None = None, 
    hooks: _t.HooksInputType | None = None, 
    json: _t.JsonType = None
)
"""

"""
import http.client  
# 开启底层模块的调试模式，打印实际发送的请求与响应。但不包含响应体
http.client.HTTPConnection.debuglevel = 1
"""

def print_prepare_req(req: requests.PreparedRequest):
    """ 
    打印预备请求
    - 仅为 request 设置头部，不包含最终发送头部
    """
    print_list = [
        "\n======= print prepare request =======",
        "===== request headers =====",
        # 方法与 URI
        f"{req.method} {req.path_url}",
        # 头部
        "\n".join([f"{name}: {value}" for name, value in req.headers.items()]),
    ]

    if req.body:
        print_list.extend([
            "===== request body =====",
            "=== byte row body ===",
            f"{req.body!r}",
            "=== pretty body ===",
            req.body
        ])

    print(*print_list, sep='\n')


def print_res(res: requests.Response):
    """ 
    打印响应 
    """
    print_list = [
        "\n======= print response =======",
        "===== response headers =====",
        f"{res.status_code} {res.reason}",
        "\n".join([f"{name}: {value}" for name, value in res.headers.items()]),
    ]

    if res.content:
        print_list.extend([
            "\n===== response body =====",
            "=== byte row body ===",
            f"{res.content!r}",
            "=== pretty body ===",
            res.text
        ])
    print(*print_list, sep='\n')

def request_example():
    method = "POST"
    path = "/"
    params = {"params_key_foo": "params_value_bar"}
    # url = f"http://127.0.0.1:80{path}"
    url = f"https://httpbin.org/post"

    headers = {
        "User-Agent": "Firefox",
        "Host": "challenge.localhost:80"
    }
    cookies = {"cookie_name": "cookie_value"}  

    data = {
        "data_key_foo": "data_value_bar"
    }

    req = requests.Request(
        method = method, 
        params= params,
        url = url,
        headers= headers,
        cookies = cookies,
        data = data
        )
    pre_req = req.prepare()
    print_prepare_req(pre_req)

    session = requests.Session()
    res = session.send(pre_req)
    print_res(res)

if __name__ == '__main__':
    request_example()