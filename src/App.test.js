import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('navigation targets exist and the current role starts expanded', () => {
  render(<App />);
  screen.getAllByRole('link').forEach(link => {
    if (link.hash) expect(document.querySelector(link.hash)).toBeTruthy();
  });
  expect(screen.getByText('HyperBlox').closest('details').open).toBe(true);
  expect(screen.getByRole('heading', {name: /Server Monitoring Dashboard/})).toBeTruthy();
});

test('failed delivery keeps the message and offers email', async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({ok: false});
  try {
    render(<App />);
    const message = screen.getByLabelText('Message');
    fireEvent.change(message, {target: {value: 'Hello'}});
    fireEvent.submit(message.form);
    await screen.findByText(/Please email me directly/);
    expect(message.value).toBe('Hello');
  } finally {
    global.fetch = originalFetch;
  }
});
