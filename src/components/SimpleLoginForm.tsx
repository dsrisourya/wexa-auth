import React, { useState } from 'react';
import { Button, Input, PasswordInput } from './ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import './LoginForm.css';

interface SimpleLoginFormProps {
  onLogin: (email: string, password: string) => void;
}

const SimpleLoginForm: React.FC<SimpleLoginFormProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await onLogin(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <CardHeader className="pb-8 space-y-2">
          <CardTitle className="text-3xl font-medium text-text-inverse-default">
            Welcome back!
          </CardTitle>
          <CardDescription className="text-base font-normal text-text-inverse-subtle">
            Don't have an account yet?{" "}
            <a href="#" className="text-text-link">
              Sign up
            </a>
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-group">
              <Input
                label="Email"
                labelClassName="text-sm text-text-inverse-subtlest font-medium"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="p-2 text-sm bg-none rounded-xl border text-text-inverse-default bg-input-container"
                placeholder="Enter your email address"
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label className="text-sm font-medium text-text-inverse-subtlest">
                Password
              </label>
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-2 text-sm rounded-xl text-text-inverse-default bg-input-container"
                placeholder="Enter your password"
                required
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              variant="app-base"
              isLoading={isLoading}
              disabled={isLoading || !email || !password}
              className="rounded-full py-2 text-sm w-full h-12 text-white"
            >
              Log in
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SimpleLoginForm;
