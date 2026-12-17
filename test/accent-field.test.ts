import { fireEvent, render } from '@testing-library/svelte';
import { expect, it, vi } from 'vitest';
import AccentField from '../src/routes/_components/AccentField.svelte';

it('synchronises the picker and hex field and preserves alpha', async () => {
  const onchange = vi.fn();
  const { getByLabelText } = render(AccentField, { value: '#abcf', onchange });
  const hex = getByLabelText('Accent');
  const picker = getByLabelText('Choose accent colour');
  expect(picker).toHaveValue('#aabbcc');
  await fireEvent.input(picker, { target: { value: '#123456' } });
  expect(hex).toHaveValue('#123456ff');
  expect(onchange).toHaveBeenCalledWith('#123456ff');
  await fireEvent.input(hex, { target: { value: '#a8C' } });
  expect(picker).toHaveValue('#aa88cc');
  await fireEvent.input(picker, { target: { value: '#fbb123' } });
  expect(hex).toHaveValue('#fbb123');
});

it('retains the previous colour during incomplete edits and supports clearing', async () => {
  const onchange = vi.fn();
  const { getByLabelText } = render(AccentField, {
    compact: true,
    value: '#123456',
    onchange,
  });
  const hex = getByLabelText('Accent');
  await fireEvent.input(hex, { target: { value: '#12' } });
  expect(getByLabelText('Choose accent colour')).toHaveValue('#123456');
  expect(onchange).not.toHaveBeenCalled();
  await fireEvent.blur(hex);
  expect(hex).toHaveValue('#123456');
  await fireEvent.input(hex, { target: { value: '' } });
  expect(onchange).toHaveBeenCalledWith('');
});
