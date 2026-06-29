import json

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# ----------------------------
# CORS
# ----------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# Product Model
# ----------------------------

class Product(BaseModel):
    name: str
    price: float
    category: str
    description: str
    image_url: str
    stock_quantity: int

# ----------------------------
# Read JSON File
# ----------------------------

with open("products.json", "r") as file:
    products = json.load(file)

# ----------------------------
# Save JSON File
# ----------------------------

def save_products():
    with open("products.json", "w") as file:
        json.dump(products, file, indent=4)

# ============================
# GET ALL PRODUCTS
# ============================

@app.get("/products")
def get_products():
    return products

# ============================
# ADD PRODUCT
# ============================

@app.post("/products")
def add_product(product: Product):

    new_product = product.model_dump()

    if products:
        new_product["id"] = max(item["id"] for item in products) + 1
    else:
        new_product["id"] = 1

    products.append(new_product)

    save_products()

    return {
        "message": "Product Added Successfully"
    }

# ============================
# UPDATE PRODUCT
# ============================

@app.put("/products/{product_id}")
def update_product(product_id: int, updated_product: Product):

    for index, item in enumerate(products):

        if item["id"] == product_id:

            updated_data = updated_product.model_dump()

            updated_data["id"] = product_id

            products[index] = updated_data

            save_products()

            return {
                "message": "Product Updated Successfully"
            }

    return {
        "message": "Product Not Found"
    }

# ============================
# DELETE PRODUCT
# ============================

@app.delete("/products/{product_id}")
def delete_product(product_id: int):

    for item in products:

        if item["id"] == product_id:

            products.remove(item)

            save_products()

            return {
                "message": "Product Deleted Successfully"
            }

    return {
        "message": "Product Not Found"
    }