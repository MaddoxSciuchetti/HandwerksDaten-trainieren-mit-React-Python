from flask import Flask, jsonify, redirect, url_for, request
import datetime
from PIL import Image
import random
import os
from os import listdir
from pathlib import Path
from flask_cors import CORS
import requests
import bs4
from openai import OpenAI
from dotenv import load_dotenv
load_dotenv()
import json
import sqlite3
import time
import asyncio


x = datetime.datetime.now()
api_key = os.environ["OPENAI_API_KEY"]
client = OpenAI()

app = Flask(__name__)
CORS(app)

list = []

@app.route('/data')
def folder_image(): 

    folder_dir = "/Users/maddoxsciuchetti/testtest/public"
    for images in os.listdir(folder_dir):
        list.append(images)
    val = random.choice(list)
    return {
            "image_url": str(val),
            }

test = []
@app.route('/get_user_info', methods=['GET', 'POST'])
def get_user_info():
    result = request.form
    info = result.to_dict(flat=False)
    for values in info.values():
        for name in values:
            test.append(name)
 

    objekt = test[-8]
    funktion = test[-7]
    confidence = test[-6]
    beschreibung = test[-5]
    beschreibung_1 = test[-4]
    umgebung = test[-3]
    gewerk = test[-2]
    img = test[-1]

    print(objekt, funktion, confidence, beschreibung, beschreibung_1, umgebung, gewerk, img)
    conn = sqlite3.connect("Handwerk.db", isolation_level=None)
    conn.execute(f'INSERT INTO Handwerk VALUES ("{objekt}", "{funktion}", "{confidence}", "{beschreibung}", "{beschreibung_1}", "{umgebung}", "{gewerk}", "{img}")')


    return {
        "response":"valid",
    }








#1. acess to result in dictionairy form
#2. loop through that dictionairy - storing that variable
#3. inserting these variables into sqlite3 backend
    







    



if __name__=='__main__':
    app.run(debug=True)



