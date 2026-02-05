let myPicker;
let c = '#7FC595';

function setup() {
  createCanvas(100, 100);

  myPicker = createColorPicker(c); // 👈 important
  myPicker.position(100, 100);
}


function draw() {
  // Use the color picker to paint the background.
  let c = myPicker.value();
  $('.colorable').css('background-color', c)
  $('#buttons').css('border-color', c)
  $('.selected').css('color', c)
  $(myPicker).css('left', '50%')


}

