import { useState, type FormEvent } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Button, Input } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { clearAuthError, login } from '@/store/slices/authSlice';
import { isValidEmail } from '@/utils/security';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(clearAuthError());

    if (!isValidEmail(email) || password.length < 8) {
      setFormError('Enter a valid email and password (min 8 characters).');
      return;
    }

    setFormError(null);
    void dispatch(login({ email: email.trim().toLowerCase(), password }));
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-md px-4 py-16">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-white/10 bg-arena-panel p-6"
          noValidate
        >
          <h1 className="font-display text-2xl font-semibold uppercase tracking-[0.08em]">
            Sign in
          </h1>
          <Input
            label="Email"
            name="email"
            type="email"
            value={email}
            autoComplete="username"
            onChange={(event) => setEmail(event.target.value)}
            maxLength={254}
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={password}
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
            maxLength={128}
            required
          />
          {(formError || error) && (
            <p className="text-sm text-red-400" role="alert">
              {formError || error}
            </p>
          )}
          <Button type="submit" isLoading={status === 'loading'} className="w-full">
            Continue
          </Button>
        </form>
      </div>
    </AppShell>
  );
}
