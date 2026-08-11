import { api } from '../lib/api'
import type { UserResponse } from '../types'

export interface RegisterPayload {
  email: string
  full_name: string
  password: string
}

export interface LoginResult {
  access_token: string
  token_type: string
}

export async function loginRequest(email: string, password: string): Promise<LoginResult> {
  const form = new URLSearchParams()
  form.set('username', email)
  form.set('password', password)
  const { data } = await api.post<LoginResult>('/auth/login', form, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
  return data
}

export async function registerRequest(payload: RegisterPayload): Promise<UserResponse> {
  const { data } = await api.post<UserResponse>('/auth/register', payload)
  return data
}

export async function fetchMe(): Promise<UserResponse> {
  const { data } = await api.get<UserResponse>('/auth/me')
  return data
}

export async function logoutRequest(): Promise<void> {
  await api.post('/auth/logout')
}

export async function forgotPasswordRequest(email: string): Promise<void> {
  await api.post('/auth/forgot-password', { email })
}
