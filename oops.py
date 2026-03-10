class student:
    def study():
        print('they do study..') #create classs

obj=student
obj.study        #create object

#conctucter

class Employes:
    def __init__(self):
        self.name='kedar'

    def hello(self):
        print(self.name)

obj=Employes()
obj.hello()    

class define:
    def hello(self):
        print('first morphism here')

class  data(define):
    def hello(self):
        print('second morphism here')

obj=data()
obj.hello()

obj=define()
obj.hello()

# abstraction

#from abc import ABC,abstractmethodclass demo(ABC):@abstractmethoddef first(self):passclass XYZ(def firprint('abstract data run...')a=demo()a.first()

# encapsulation

class Employes:
    def __init__(self):
        self.name='kedar'

    def hello(self):
        print(self.name)

obj=Employes()
obj.hello()    

# multilevel

class type():
    def shop(self):
      print('this shop is no.1')

class type1(type):
    def shop1(self):
     print('this shop is no.2')

class type2(type1):
    def shop2(self):
        print('this is shop no.3')    

abc=type2()
abc.shop()
abc.shop1()
abc.shop2()

#multiple

class type():
    def shop(self):
      print('this shop is no.1')

class type1():
    def shop1(self):
     print('this shop is no.2')

class type2(type,type1):
    def shop2(self):
        print('this is shop no.3')    


abc=type2()
abc.shop()
abc.shop1()
abc.shop2()

#hirachical

class type():
    def shop(self):
      print('this shop is no.1')

class type1(type):
    def shop1(self):
      print('this shop is no.2')

class type2(type):
    def shop2(self):
     print('this shop is no.3')          

abc=type2()
abc1=type1()
abc.shop()
abc.shop2()
abc1.shop()
abc1.shop1()


class type():
    def shop(self):
      print('this shop is no.1')

class type1(type):
    def shop1(self):
     print('this shop is no.2')

class type2(type1):
    def shop2(self):
        print('this is shop no.3')   

class type3(type2,type1):
    def shop3(self):
        print('this is shop no.4')


abc=type2()
abc1=type1()
abc.shop()
abc.shop2()
abc1.shop()
abc1.shop1()

