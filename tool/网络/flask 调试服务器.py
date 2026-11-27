#!/run/dojo/bin/python3

import flask, os

app = flask.Flask(__name__)

@app.before_request
def print_request():
    print_list = [
        "\n====== print request ======",
        f"url: {flask.request.url}",
        f"client_addr: {flask.request.environ['REMOTE_ADDR']}:{flask.request.environ['REMOTE_PORT']}",
        f"server_addr: {flask.request.server}",
        "=== print headers ===",
        f"{flask.request.method} {flask.request.path} {flask.request.environ["SERVER_PROTOCOL"]}",
        f"{flask.request.headers}",
        "=== print row body ===",
        f"{flask.request.get_data()}",
    ]
    print('\n'.join(print_list))
    # 打印环境信息
    # print(f"{flask.request.environ}")

@app.after_request
def print_response(response: flask.Response):
    print_list = [
        "\n====== print response ======",
        "=== print headers ===",
        f"{response.status} {flask.request.environ["SERVER_PROTOCOL"]}",
        f"{response.headers}",
        "=== print row body ===",
        f"{response.get_data()}"
    ]
    print('\n'.join(print_list))
    return response

@app.after_request
def set_headers(response: flask.Response):
    # 设置跨域头部
    response.headers["Access-Control-Allow-Origin"] = "*"
    return response

@app.route("/", methods=["GET", "POST"])
def homepage():
    with open("csrf_test.html") as f:
        return f.read()

# 启用 deubg 模式：代码变动时热重载，立即生效
app.debug = True
app.secret_key = os.urandom(8)
app.run("hacker.localhost", 1337)