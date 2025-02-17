import {createContext, useState, useContext} from 'react';

const SignUpContext = createContext();

export function SignUpProvider({children}) {
  const [phoneNumber, setPhoneNumber] = useState('');

  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const [gender, setGender] = useState('');

  const [nickName, setNickName] = useState('');

  return (
    <SignUpContext.Provider
      value={{
        phoneNumber,
        setPhoneNumber,
        birthYear,
        setBirthYear,
        birthMonth,
        setBirthMonth,
        birthDay,
        setBirthDay,
        height,
        setHeight,
        weight,
        setWeight,
        gender,
        setGender,
        nickName,
        setNickName,
      }}>
      {children}
    </SignUpContext.Provider>
  );
}

export function useSignUpContext() {
  return useContext(SignUpContext);
}
