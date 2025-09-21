const result = document.getElementById("result");
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "Clear") {
      result.value = "";
    } else if (value === "←") {
      result.value = result.value.slice(0, -1);
    } else if (value === "=") {
      try {
        // Evaluate expression safely
        if (result.value.includes("/0")) {
          result.value = "Error: Division by 0";
        } else {
          result.value = eval(result.value);
        }
      } catch {
        result.value = "Error";
      }
    } else {
      result.value += value;
    }
  });
});
