import { describe, it, expect } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import FormInputDate from '@/components/form/FormInputDate.vue';
import * as dateHelpers from '@/modules/helpers/dateHelpers';

/** Mounts the input with a working v-model: each emitted value goes back in as `modelValue`. */
const mountWithVModel = (modelValue?: Date): VueWrapper => {
  const wrapper: VueWrapper = mount(FormInputDate, {
    props: {
      name: 'sendDate',
      title: 'Date send',
      modelValue,
      'onUpdate:modelValue': (value: Date | undefined) => wrapper.setProps({ modelValue: value })
    }
  });
  return wrapper;
};

const lastEmitted = (wrapper: ReturnType<typeof mountWithVModel>) =>
  wrapper.emitted('update:modelValue')!.at(-1)![0] as Date;

describe('FormInputDate', () => {
  it.each([
    ['0002-05-10', 2],
    ['0020-05-10', 20],
    ['0202-05-10', 202]
  ])('keeps the year of "%s" instead of mapping it to 19xx', async (typed, year) => {
    const wrapper = mountWithVModel();
    const input = wrapper.find('input[name="sendDate"]');

    await input.setValue(typed);

    const emitted = lastEmitted(wrapper);
    expect(emitted.getFullYear()).toBe(year);
    expect(emitted.getMonth()).toBe(4);
    expect(emitted.getDate()).toBe(10);
    expect((input.element as HTMLInputElement).value).toBe(typed);
  });

  it('lets the user type the year digit by digit without rewriting the input', async () => {
    const wrapper = mountWithVModel(new Date(2023, 4, 10));
    const input = wrapper.find('input[name="sendDate"]');

    // What Chrome sends on each digit typed in the year segment
    for (const typed of ['0002-05-10', '0020-05-10', '0202-05-10', '2024-05-10']) {
      await input.setValue(typed);
      expect((input.element as HTMLInputElement).value, `after typing ${typed}`).toBe(typed);
    }

    const emitted = lastEmitted(wrapper);
    expect(dateHelpers.format(emitted, 'yyyy-mm-dd')).toBe('2024-05-10');
  });

  it('displays a year below 1000 with 4 digits', () => {
    const date = new Date(0);
    date.setFullYear(202, 4, 10);

    const wrapper = mountWithVModel(date);

    expect((wrapper.find('input[name="sendDate"]').element as HTMLInputElement).value).toBe(
      '0202-05-10'
    );
  });
});
