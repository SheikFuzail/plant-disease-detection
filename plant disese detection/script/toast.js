function SHOW_TOAST() {
  //Shows that the model is loading...
  toast.className = "show";
}
function END_TOAST() {
  // Shows that the model has finished loading
  // Hide toast
  toast.innerHTML = "Loaded model successfully !";
  setTimeout(function () {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}
