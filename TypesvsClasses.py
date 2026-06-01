"""
*** Types v/s Classes/Inheritance***
1. Types in python:
    In python a type defines the fundamental characteristics and behaviour of an object. 
    Everything in python is an object, and every object has a type that dictates
    what operations can be performed on it.
"""

def process_data_input(data):
    data_type = type(data)

    if data_type is str:
        print(f"Handling file path: Loading data from {data}....")
        return {"source" : "file"}
    
    elif data_type is list:
        print(f"Handling batch data: Processing {len(data)}.")
        return{"source": "batch","count":len(data)}
    
    elif data_type is APIConfig:
        print(f"Handling custom config object: Initialize complete.")
        return{"source": "config_object"}
    
    else:
        raise TypeError(f"Unsupported data type {data_type}")
    

class APIConfig:
    pass
process_data_input("settings, json")
process_data_input([100,200,300])
process_data_input(APIConfig())

"""
2.Class as a type factory:
    When you define a claass using the standard class keyboard, you are essentially defining a new custom data type.
    Definiton: A class is blueprint or a factory for creating a specific types of objects.
    Factory Process: When you call the class name, the class acts as a factory, executing it's __new__ method 
    create the raw object and then __init__ method to initial it.
    Result: Every instance produced by the class is of that new custom type.
"""

class Payment:
    def __init__(self, amount, method):
        self.amount = amount
        self.method = method
        self.is_processed = False

    def process(self):
        if not self.is_processed:
            print(f"Processing Rs. {self.amount: .2f} via {self.method}.")
            self.is_processed = True
            return True
        return False

print(type(Payment))

p1 = Payment(20000, "Credit Card")
p2 = Payment(10000, "Net Banking")

p1.process()
p2.process()

"""
3. Creating a classes dynamically with type()
    This is where the concept of types gets meta. In python the type() function has two forms:
    Single Argument: type(object) return the type(class) of an object.
    Three Argument: type(name, bases, dict) creates a new class dynamically at runtime.
    When you use the class keyword, python's interpreter is actually executing this three-argument form type() behind the scene.

"""

def dynamic_user_init(self,name,id):
    self.name = name
    self.id = id

def dynamic_user_get_info(self):
    return f"user: {self.name}, ID: {self.id}"

class_name = "DynamicUser"
base_classes = ()
class_attributes = {
    "version": "1.0",
    "__init__" : dynamic_user_init,
    "get_info" : dynamic_user_get_info
}

DynamicUser = type(class_name, base_classes, class_attributes)

user_instance = DynamicUser("Hello", 123)
print(f"Instance Type: {type(user_instance)}")
print(f"Info: {user_instance.get_info()}")
print(f"Class Attributes: {DynamicUser, version}")