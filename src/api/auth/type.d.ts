interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  createAt?: string;
  updateAt?: string;
}
namespace AUTH {
  type signupRes = {
    message: string;
    user: User;
    token: string;
  };
  type signupReq = {
    email: string;
    password: string;
    name: string;
  };

  type signinRes = {
    message: string;
    user: User;
    token: string;
  };
  type signinReq = {
    email: string;
    password: string;
  };
}
