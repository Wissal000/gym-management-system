import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // login or register

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:4000/api/users/register",
        registerForm,
      );
      toast.success("Account created successfully!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:4000/api/users/login",
        loginForm,
      );
      toast.success("Logged in successfully!");
      navigate("/services");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      <img
        src="/gym.jpg"
        alt="Gym Background"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <Card className="w-[400px] shadow-2xl overflow-hidden rounded-3xl backdrop-blur-md transition-all duration-500">
        <CardHeader className="bg-white/80 p-6">
          <div className="flex justify-center gap-2 mb-4 rounded-fullp-1">
            <Button
              variant={mode === "login" ? "default" : "ghost"}
              size="sm"
              className="w-1/2 rounded-full"
              onClick={() => setMode("login")}
            >
              Login
            </Button>
            <Button
              variant={mode === "register" ? "default" : "ghost"}
              size="sm"
              className="w-1/2 rounded-full"
              onClick={() => setMode("register")}
            >
              Register
            </Button>
          </div>
          <CardTitle className="text-center text-2xl font-semibold">
            {mode === "login" ? "Welcome Back" : "Create Your Account"}
          </CardTitle>
          <CardDescription className="text-center text-gray-600">
            {mode === "login"
              ? "Login to book gym appointments"
              : "Register to start your fitness journey"}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6">
          <div
            className={`transition-transform duration-500 ${
              mode === "register" ? "translate-x-0" : "translate-x-0"
            }`}
          >
            {mode === "register" ? (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    name="name"
                    placeholder="Enter your name"
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
                <Button className="w-full">Register</Button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    onChange={handleLoginChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    onChange={handleLoginChange}
                    required
                  />
                </div>
                <Button className="w-full">Login</Button>
              </form>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
