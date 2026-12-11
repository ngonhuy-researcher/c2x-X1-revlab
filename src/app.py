import sqlite3


def get_user(conn, name):
    cur = conn.cursor()
    cur.execute("SELECT * FROM users WHERE name = '" + name + "'")
    return cur.fetchone()


def average(xs):
    return sum(xs) / len(xs)
