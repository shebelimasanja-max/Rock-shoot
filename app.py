from flask import Flask,request,render_template,jsonify
app=Flask(__name__)

@app.route('/')
def home_page():
    return render_template('UI.html')

@app.route('/play',methods=["POST"])
def play():
    def computer_fn():
        import random 
        option=["rock","paper","scissor"]
        computer_option=random.choices(option)
        return computer_option
    data=request.get_json()
    user_choice=data.get('input')
    if user_choice!=0:
        if (user_choice==1):
            user_choice="paper"
        elif (user_choice==2):
            user_choice="scissor"
        elif (user_choice==3):
            user_choice="rock"

        list_option=[user_choice,computer_fn()[0]]
        if list_option[0]=="paper" and list_option[1]=="rock":
            status="Win"
        elif list_option[0]=="scissor" and list_option[1]=="paper":
            status="Win"
        elif list_option[0]=="rock" and list_option[1]=="scissor":
            status="Win"
        elif list_option[0]==list_option[1]:
            status="Draw"
        else:
            status="Lost"
    else:
        status="Select First"
        list_option=[0,None]
    return jsonify({
        "status":status,
        "comp_choice":list_option[1]
    })
if (__name__)==('__main__'):
    app.run(debug=False)