<html>
<head>
    <title>Thank you</title>
    <link rel="stylesheet" type="text/css" href="css/style.css" />
</head>
<body class="body-thanks">
<?php
if(!isset($_POST['submit'])) {
    //This page should not be accessed directly. Need to submit the form.
    echo '<div class="form-thanks">Thank you for contacting us</div>';
    echo '<a class="form-thanks-a" href="http://www.kamjali.com">Return to website</a>';
}
$name = $_POST['last-name'];
$firstname = $_POST['first-name'];
$visitor_email = $_POST['email'];
$phone = $_POST['phone'];
$message = $_POST['message'];

//Validate first
if(empty($name)||empty($visitor_email))
{
    echo "Name and email are mandatory!";
    exit;
}

if(IsInjected($visitor_email))
{
    echo "Bad email value!";
    exit;
}

$email_from = 'kambizjalali77@gmail.com';//<== update the email address
$email_subject = "New contact website";
$email_body = "You have received a new message from the user:::$firstname\n $name.\n". "phone number user::: $phone.\n".
    "Here is the message:\n $message./ \n".

    $to = "kambizjalali77@gmail.com";//<== update the email address
$headers = "From: $email_from \r\n";
$headers .= "Reply-To: $visitor_email \r\n";
//Send the email!
mail($to,$email_subject,$email_body,$headers);
//done. redirect to thank-you page.
//header('Location: thank-you.html');
// Function to validate against any email injection attempts
function IsInjected($str)
{
    $injections = array('(\n+)',
        '(\r+)',
        '(\t+)',
        '(%0A+)',
        '(%0D+)',
        '(%08+)',
        '(%09+)'
    );
    $inject = join('|', $injections);
    $inject = "/$inject/i";
    if(preg_match($inject,$str))
    {
        return true;
    }
    else
    {
        return false;
    }
}

?>
</body>
</html>
