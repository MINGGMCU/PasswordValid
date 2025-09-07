// viết chương tình kiếm tra tính hợp lệ của mk
// 1. Mật khẩu hợp lệ khi có ít nhất 6 ký tự
// 2. Chứa ít nhất 1 chữ cái viêt hoa
// 3. Chứa ít nhất 1 chữ cái viết thường
// 4. chứa ít nhất 1 chữ số
// b. cho người dùng nhập vào mật khẩu để login/ so sánh nếu đúng mở , sai quá 5 lần  khóa đăng nhập thoát chương trình

function iPasswordValid(password) {
  if (password.length < 6) {
    return false;
  }
  let hasUpperCase = false;
  let hasLowerCase = false;
  let hasDigit = false;

  for (let i = 0; i < password.length; i++) {
    let char = password[i];
    if (char >= "a" && char <= "z") hasLowerCase = true;
    else if (char >= "A" && char <= "Z") hasUpperCase = true;
    else if (char >= "0" && char <= "9") hasDigit = true;
  }

  return hasDigit && hasLowerCase && hasUpperCase;
}

//Set mật khẩu
function setPassword() {
  let password = prompt("Mời thiết lập mật khẩu: ");

  if (iPasswordValid(password)) {
    alert("Đặt mật khẩu thành công: " + password);
    return password;
  } else{
    alert(` Mật khẩu khong hợp lệ: 
        1. Có ít nhất 6 ký tự
        2. Có ít nhất 1 số
        3. Có ít nhất 1 ký tự viết hoa
        4. có ít nhất 1 ký tự viết thường`);
        // gọi hàm set mật khẩu:
        setPassword();
  }
  
}

// Gọi hàm setPass và gán pass vào biến nếu thành công
let passwordOK = setPassword();

//Viết chương trình đăng nhập
let countLogin = 0 ;
while(true){
    let passwordLogin = prompt("Mời đăng nhập mật khẩu: ");
    if(passwordLogin === passwordOK){
        alert("Đăng nhập thành công!");

    }
    else{
        countLogin ++;
        if(countLogin<5){
            alert("Bạn đã nhập sai pass, số lần thử: "+countLogin+" /5");

        }else{
            alert("Bạn đã thử 5 lần, tài khoản của bạn sẽ bị block, liên hệ admin");
            break;
        }
    }
}
