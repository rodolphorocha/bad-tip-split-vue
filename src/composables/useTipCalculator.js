import { ref } from 'vue';

export function useTipCalculator() {
  const bill = ref('');
  const tip = ref('');
  const people = ref('');

  const total = ref(0);
  const tipValue = ref(0);
  const perPerson = ref(0);
  const message = ref('');

  function calculate() {
    const billValue = Number(bill.value);
    const tipPercent = Number(tip.value);
    const peopleCount = Number(people.value);

    if (!billValue || !tipPercent || !peopleCount) {
      message.value = 'Preencha todos os campos corretamente';
      return;
    }

    tipValue.value = (billValue * tipPercent) / 100;
    total.value = billValue + tipValue.value;
    perPerson.value = total.value / peopleCount;
    message.value = 'Cálculo realizado com sucesso!';
  }

  return {
    bill,
    tip,
    people,
    total,
    tipValue,
    perPerson,
    message,
    calculate
  };
}
