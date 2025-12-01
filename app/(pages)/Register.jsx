import React, { useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import api from "@/api/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RegisterAndLogin() {
  const [activeTab, setActiveTab] = useState("register"); // "register" | "login"

  // REGISTER STATES
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [birthday, setBirthday] = useState("");
  const [gender, setGender] = useState("");

  // LOGIN STATES
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [message, setMessage] = useState("");

  // ---------------- REGISTER HANDLER ----------------
  const handleRegister = async () => {
    setMessage("Processing...");
    try {
      const res = await api.post("/auth/register", {
        name,
        lastname,
        username,
        email,
        password,
        profilePic,
        bio,
        location,
        birthday,
        gender,
      });

      // Save token
      await AsyncStorage.setItem("token", res.data.token);

      // save full user data
      await AsyncStorage.setItem("user", JSON.stringify(res.data.user));

      setMessage("Registered successfully. Switch to Login!");
      setActiveTab("login"); // Auto-switch to login tab
    } catch (err) {
      console.log(err);
      setMessage(err.response?.data?.message || "Registration failed.");
    }
  };

  // ---------------- LOGIN HANDLER ----------------
  const handleLogin = async () => {
    setMessage("Processing...");
    try {
      const res = await api.post("/auth/login", {
        email: loginEmail,
        password: loginPassword,
      });

      // Save token
      await AsyncStorage.setItem("token", res.data.token);

      //save user info too
      await AsyncStorage.setItem("user", JSON.stringify(res.data.user));

      setMessage("Login successful!");
      router.replace("/(tabs)/profile");
    } catch (err) {
      console.log(err);
      setMessage(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <View style={{ padding: 16, marginTop: 12 }}>
      {/* ---------------- TABS ---------------- */}
      <View style={{ flexDirection: "row", marginBottom: 16 }}>
        <TouchableOpacity onPress={() => setActiveTab("register")}>
          <Text className="text-2xl font-bold">Register</Text>
        </TouchableOpacity>

        <Text className="text-2xl font-bold"> | </Text>

        <TouchableOpacity onPress={() => setActiveTab("login")}>
          <Text className="text-2xl font-bold">Login</Text>
        </TouchableOpacity>
      </View>

      {/* ---------------- TAB CONTENT ---------------- */}

      {activeTab === "register" && (
        <View>
          <Text>Register</Text>

          <TextInput placeholder="Name" value={name} onChangeText={setName} />
          <TextInput
            placeholder="Last Name"
            value={lastname}
            onChangeText={setLastname}
          />
          <TextInput
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            placeholder="Password"
            value={password}
            secureTextEntry
            onChangeText={setPassword}
          />
          <TextInput
            placeholder="Profile Picture URL"
            value={profilePic}
            onChangeText={setProfilePic}
          />

          <TextInput
            placeholder="About yourself"
            value={bio}
            onChangeText={setBio}
          />

          <TextInput
            placeholder="Your location"
            value={location}
            onChangeText={setLocation}
          />

          <TextInput
            placeholder="Birthday"
            value={birthday}
            secureTextEntry
            onChangeText={setBirthday}
          />

          <TextInput
            placeholder="Gender"
            value={gender}
            secureTextEntry
            onChangeText={setGender}
          />

          <Button title="Register" onPress={handleRegister} />
        </View>
      )}

      {activeTab === "login" && (
        <View>
          <Text>Login</Text>

          <TextInput
            placeholder="Email"
            value={loginEmail}
            onChangeText={setLoginEmail}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            value={loginPassword}
            onChangeText={setLoginPassword}
          />

          <Button title="Login" onPress={handleLogin} />
        </View>
      )}

      {message ? <Text>{message}</Text> : null}
    </View>
  );
}
