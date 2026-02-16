# a_tuple = (0, "red")
# (one, two) = a_tuple

# # functions
# def get_greeting():
#     return "Hello from a function"
#     print("Hello")

# # get_greeting()

# def myFunction(name):
#     return get_greeting()
#     print("goodbye!")

# def sum(a, b):
#     c = a+b
#     print(c)

# def get_greetings():
#     print("hello!!")

# message = get_greetings()
# print(message)

# def names(fname, lname = "Doe"):
#     pass

# mydict = {
#     "firstname": "Jane",
#     "lastname" : "Doe",
#     "age": 22
# }

# # if you want only positional arguments
# def name(name, /):
#     pass

# # if you want keyword arguments
# def name(*, name):
#     pass


# def myfunc():
#     x = 120
#     def mydef():
#         nonlocal x
#         x = 10
#     mydef()
#     return x


def changecase(func):
    def myinner():
        return func().upper()
    return myinner

@changecase
def myfunction():
    return "Hello Sally"

# print(myfunction())

def myfunc(n):
    return lambda a : a * n

mydoubler = myfunc(2)
print(mydoubler(11))

# PYTHON CLASSES
class Fruits:
    
    def __init__(self, name, colour):
        self.name = name
        self.colour = colour

    def state(self):
        print(self.name + " is a good fruit!")

c1 = Fruits("Apple", "Red")
