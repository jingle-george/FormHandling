import { useForm } from "react-hook-form";

export default function HandlingForm() {


  const {
    register,
    handleSubmit,
    formState: { errors,isSubmitting },
  } = useForm({ mode: "onChange" }); // ✅ Real-time validation

  async function onSubmit(data){
    await new Promise((resolve)=>
      setTimeout(resolve,5000));
      console.log("Data submitted",data)
    
  }


  

  // ✅ Correct syntax for the handler
  const HandleData = (data) => {
    // console.log("Form Data:", data);
  };

  return (
    <>
      <h1>Welcome To FormHandling</h1>

      <div>
        <form onSubmit={handleSubmit(HandleData)}>
          <label class="uname" htmlFor="uname">UserName</label>
          {/* <br/> */}
          <input
            type="text"
            {...register("uname", {
              required: "Username is required",
              minLength: {
                value: 3,
                message: "The field must contain atleast 3 characters",
              },
              maxLength: {
                value: 6,
                message: "The field cannot exceed 6 characters",
              },
            })}
            placeholder="Enter your user name"
          />
          {errors.uname && (
            <p style={{ color: "red" }}>{errors.uname.message}</p>
          )}

          <br />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            {...register("password",
                 {required: "Password is required",

validate:
{
    minLength:(value)=>value.length>=8 || "Password must contain 8 characters",
        maxLength:(value)=>value.length<=16 || "Password must contain 16 characters",
        hasUpper:(value)=>
            /[A-Z]/.test (value )||"password must contain atleast one Upper case",
        hasLower:(value)=>
         /[a-z]/.test (value) ||"password must contain atleast one Lower case",
        hasNumber:(value)=>
         /\d/.test (value) ||"password must contain atleast one Numeric value",
        hasSpecialchar:(value)=>
         /[!@#$%^&*()_]/.test (value) ||"password must contain atleast one Special character",
        
        




}

                    // pattern:{value: /^(?=.*[a-z])(?=.*\d)(?=.*[!@#\$%\^&\*])[A-Za-z\d@!#\$%\^&\*]{8,}$/,message:"Password must contain upper case and lower case and along with special characters!!"}
            })}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}

          <br />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
            })}
            placeholder="Enter your Email"
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}

          <br />

          <button onClick={onSubmit} disabled={isSubmitting}>Submit</button>
        </form>
      </div>
    </>
  );
}

