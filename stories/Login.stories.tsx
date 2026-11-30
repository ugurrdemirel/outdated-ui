import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoginCard, FieldRow, TextInput, Button, Container, Main, AppFooter } from "../src";

const meta = {
  title: "Forms/Login",
  component: LoginCard,
} satisfies Meta<typeof LoginCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A neutral mark, reused by the Chrome story. */
const mark = (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
    <defs>
      <linearGradient id="sb-login-mark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f83c4" />
        <stop offset="1" stopColor="#2f5c96" />
      </linearGradient>
    </defs>
    <rect width="16" height="16" rx="3" fill="url(#sb-login-mark)" />
    <rect x="3.5" y="7.2" width="9" height="1.6" rx="0.8" fill="#ffffff" />
    <circle cx="8" cy="4.6" r="1.2" fill="#ffffff" />
  </svg>
);

export const SignIn: Story = {
  args: { title: "Log in", children: null },
  render: () => (
    <div className="oui-root">
      <Container>
        <Main>
          <LoginCard
            title="Log in"
            icon={mark}
            footer={
              <>
                Forgot your password? <a href="#">Reset it</a>
              </>
            }
          >
            <FieldRow label="Email" htmlFor="lg-email">
              <TextInput id="lg-email" name="email" type="email" autoComplete="username" />
            </FieldRow>
            <FieldRow label="Password" htmlFor="lg-password">
              <TextInput id="lg-password" name="password" type="password" autoComplete="current-password" />
            </FieldRow>
            <Button type="submit" variant="primary" block>
              Log in
            </Button>
          </LoginCard>
        </Main>
      </Container>
      <AppFooter>© 2026 Acme, Inc.</AppFooter>
    </div>
  ),
};
