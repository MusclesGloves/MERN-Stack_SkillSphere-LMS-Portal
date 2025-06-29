//TGjeSgx7sslDyOUl
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
// @ts-ignore
import { use, useState } from "react";
import { useRegisterUserMutation, useLoginUserMutation } from "../features/api/authApi"
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom"

export function Login() {
  // This component renders a login and signup form using tabs.
  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loginInput, setLoginInput] = useState({
    email: "",
    password: ""
  });

  const [registerUser, { 
          data: registerData, 
          isLoading: registerIsLoading, 
          error: registerError, 
          isSuccess: regiserIsSuccess 
        },
  ] = useRegisterUserMutation();

  const [loginUser, { 
          data: loginData, 
          isLoading: loginIsLoading, 
          error:loginError, 
          isSuccess:loginIsSuccess 
        },
  ] = useLoginUserMutation();


  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      // @ts-ignore
      setSignupInput(prev => ({ ...signupInput, [name]: value }));
    } else {
      // @ts-ignore
      setLoginInput(prev => ({ ...loginInput, [name]: value }));
    }
  }

  const handleRegistration = async (type) => {
    const inputData = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;
    await action(inputData);
  }

  const navigate = useNavigate();

  useEffect(() => {
    if (regiserIsSuccess && registerData) {
      // Handle successful registration, e.g., redirect or show a message
      toast.success(registerData.message || "Signup successful!");
    }
    if (loginIsSuccess && loginData) {
      // Handle successful login, e.g., redirect or show a message
      toast.success(loginData.message || "Login successful!");
      navigate("/"); // Redirect to home page after login
    }

    if (registerError) {
      // Handle registration error
      // @ts-ignore
      toast.error(registerError.data?.message || "Registration failed. Please try again.");
    }
    if (loginError) {
      // Handle login error
      // @ts-ignore
      toast.error(loginError.data?.message || "Login failed. Please try again.");
    }
  }, [registerIsLoading, registerData, loginIsLoading, loginData, loginError, registerError]);

  return (
    <div className="flex w-full items-center justify-center mt-20">
      <Tabs defaultValue="login" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
          <
// @ts-ignore
          TabsTrigger value="signup">Signup</TabsTrigger>
          <
// @ts-ignore
          TabsTrigger value="login">Login</TabsTrigger>
        </TabsList>
        <
// @ts-ignore
        TabsContent value="signup">
          <
// @ts-ignore
          Card>
            <
// @ts-ignore
            CardHeader>
              <
// @ts-ignore
              CardTitle>Signup</CardTitle>
              <
// @ts-ignore
              CardDescription>
                Create a new account and click signup when you're done.
              </CardDescription>
            </CardHeader>
            <
// @ts-ignore
            CardContent className="space-y-2">
              <div className="space-y-1">
                <
// @ts-ignore
                Label htmlFor="name">Name</Label>
                <
// @ts-ignore
                Input name="name" value={signupInput.name} onChange={(e) => changeInputHandler(e, "signup")} type="text" placeholder="Eg. Peter" required="true" />
              </div>
              <div className="space-y-1">
                <
// @ts-ignore
                Label htmlFor="username">Email</Label>
                <
// @ts-ignore
                Input name="email" value={signupInput.email} onChange={(e) => changeInputHandler(e, "signup")} type="email" placeholder="Peter@gmail.com" required="true" />
              </div>
              <div className="space-y-1">
                <
// @ts-ignore
                Label htmlFor="password">Password</Label>
                <
// @ts-ignore
                Input name="password" value={signupInput.password} onChange={(e) => changeInputHandler(e, "signup")} type="password" placeholder="peter123" required="true" />
              </div>
            </CardContent>
            <
// @ts-ignore
            CardFooter>
              <
// @ts-ignore
              Button disabled={registerIsLoading}  onClick={() => handleRegistration("signup")}>{
                registerIsLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait...
                  </>
                ) : "Signup"
                }</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <
// @ts-ignore
        TabsContent value="login">
          <
// @ts-ignore
          Card>
            <
// @ts-ignore
            CardHeader>
              <
// @ts-ignore
              CardTitle>Login</CardTitle>
              <
// @ts-ignore
              CardDescription>
                Login your password here. After signup, you'll be logged in.
              </CardDescription>
            </CardHeader>
            <
// @ts-ignore
            CardContent className="space-y-2">
              <div className="space-y-1">
                <
// @ts-ignore
                Label htmlFor="current">Email</Label>
                <
// @ts-ignore
                Input name="email" value={loginInput.email} onChange={(e) => changeInputHandler(e, "login")} type="email" placeholder="Peter@gmail.com" required="true" />
              </div>
              <div className="space-y-1">
                <
// @ts-ignore
                Label htmlFor="new">Password</Label>
                <
// @ts-ignore
                Input name="password" value={loginInput.password} onChange={(e) => changeInputHandler(e, "login")} type="password" placeholder="peter123" required="true" />
              </div>
            </CardContent>
            <
// @ts-ignore
            CardFooter>
              <
// @ts-ignore
              Button disabled={loginIsLoading}  onClick={() => handleRegistration("login")}>
                {
                  loginIsLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait...
                    </>
                  ) : "Login"
                }
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
