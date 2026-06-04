import { useState } from 'react';
import { Mail, Lock, Globe, Monitor } from 'lucide-react';

function Login({ onSwitch }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
   
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      console.log('Login submitted:', formData);
    
    }
  };

  return (
    <div className="glass-panel w-full max-w-md p-10 rounded-3xl animate-fade-in-up">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
          Welcome Back
        </h1>
        <p className="text-slate-400 text-sm">
          Please log in to your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="input-glass w-full pl-11 pr-4 py-3 rounded-xl"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="text-red-400 text-xs mt-1 absolute -bottom-5">{errors.email}</p>}
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          </div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="input-glass w-full pl-11 pr-4 py-3 rounded-xl"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="text-red-400 text-xs mt-1 absolute -bottom-5">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center">
            <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500 bg-black/20" />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-400">
              Remember me
            </label>
          </div>
          <div className="text-sm">
            <a href="#" className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
              Forgot password?
            </a>
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 transform transition-all active:scale-[0.98]"
        >
          Log In
        </button>
      </form>

      <div className="flex items-center my-6">
        <div className="flex-1 border-t border-white/10"></div>
        <span className="px-3 text-slate-400 text-sm">or continue with</span>
        <div className="flex-1 border-t border-white/10"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button type="button" className="flex items-center justify-center gap-2 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors">
          <Monitor className="h-5 w-5" />
          <span className="text-sm font-medium">Google</span>
        </button>
        <button type="button" className="flex items-center justify-center gap-2 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors">
          <Globe className="h-5 w-5" />
          <span className="text-sm font-medium">GitHub</span>
        </button>
      </div>

      <p className="text-center mt-8 text-sm text-slate-400">
        Don't have an account?{' '}
        <button onClick={onSwitch} className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors cursor-pointer bg-transparent border-none">
          Sign up
        </button>
      </p>
    </div>
  );
}

export default Login;
