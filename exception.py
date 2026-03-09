num1=int(input("enter a value num1:-"))
num2=int(input("enter a value num2:-"))

try:
    xyz=num1/num2
    print(xyz)
except:
    print("Error occure when a wrong answer called")    
else:
    print("this method occure when no error present..u")
finally:
    print("always excuted...")
