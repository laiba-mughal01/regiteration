$(document).ready(function(){
    $("form").submit(function(e){
   e.preventDefault();
   $(".error").text("");
   let isValid = true;


   //Name
   if ($("#fullname").val().trim() === ""){
   $("#fullname").next(".error").text("Please enter your full name");
   isValid = false;}

   //Email
    if ($("#email").val().trim() === ""){
   $("#email").next(".error").text("Please enter your email");
   isValid = false;}

   //Password
    let password = $("#password").val();
    let passwordPattern = 
     
     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;

        if(password === ""){
            $("#password").next(".error").text("Please enter password");
            isValid = false;
        }
        else if(!passwordPattern.test(password)){
            $("#password").next(".error").text(
                "Password must contain 8 characters, one uppercase, one lowercase, one number and one special character"
            );
            isValid = false;
        }

        // Gender
        if(!$("input[name='gender']:checked").length){
            $("#genderError").text("Please select gender");
            isValid = false;
        }

     //Age
     if ($("#age").val().trim() === ""){
   $("#age").next(".error").text("Please enter your age");
   isValid = false; }

   if ($("#course").val() === ""){
   $("#course").next(".error").text("Please select the course");
   isValid = false;}

   if (!$("#terms").is(":checked")){
   $("#termsError").text("Must accept terms and conditions");
   isValid = false;}
   if(isValid){
    alert("Registration Successful!");
    $("form")[0].submit();
   }
   });
});