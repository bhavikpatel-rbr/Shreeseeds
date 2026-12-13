'use client';

import { useActionState, useState } from 'react';
import { loginAction } from '../actions';

export default function LoginForm({ next }) {
  const [state, formAction, pending] = useActionState(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="adm-form">
      <input type="hidden" name="next" value={next} />

      <label className="adm-field">
        <span>Email</span>
        <input key={state?.email ?? ''} name="email" type="email" autoComplete="username" required autoFocus={!state?.email} defaultValue={state?.email ?? ''} className="adm-input" />
      </label>

      <label className="adm-field">
        <span>Password</span>
        <div className="adm-input-wrap">
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            className="adm-input"
          />
          <button type="button" className="adm-input-toggle" onClick={() => setShowPassword((s) => !s)}>
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </label>

      {state?.error && <p className="adm-error" role="alert">{state.error}</p>}

      <button type="submit" className="adm-btn adm-btn-primary" disabled={pending}>
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
