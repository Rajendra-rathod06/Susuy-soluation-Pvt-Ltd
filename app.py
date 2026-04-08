
from flask import Flask, request, redirect
import mysql.connector

app = Flask(__name__)


# MySQL connection


db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Rajendra@810",
    database="susy_contactus"
)

cursor = db.cursor()

@app.route('/contact', methods=['POST'])
def contact():

    name = request.form['name']
    email = request.form['email']
    phone = request.form['phone']
    message = request.form['message']

    sql = "INSERT INTO contacts (name,email,phone,message) VALUES (%s,%s,%s,%s)"
    values = (name,email,phone,message)

    cursor.execute(sql, values)
    db.commit()

    return "Message Sent Successfully"

if __name__ == '__main__':
    app.run(debug=True)