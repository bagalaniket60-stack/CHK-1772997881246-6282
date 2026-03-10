#contact book app

contacts={}

while True:
    print('\ncontact book app')
    print('1: create contact')
    print('2: view contact')
    print('3: upfate conatct')
    print('4: delete contact ')
    print('5: search contact')
    print('6: count contact')
    print('7: exits contact')

    choise=int(input('enter a contact number'))

    if choise == '1':
        name=input('enter your name')
        if name in contacts:
            print('the contact name {name} already exits')
        else:
            age=input('enter your age:')
            email=input('enter your email:')
            mobile=input('enter your mobile: ')
            contacts[name]={f'age':int(age),'email':email,'moobile':mobile}
            print('name of the user {name} is successfully created') 

    elif choise == '2':
         name=input('enter your name in view:')

         if name in contacts:
             contact=contacts[name]
             print(f'you can view a {name} successfully')
         else:
              print('contact not found')

                  


            
