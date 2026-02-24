var planet_names = getColumn("Planets of our Solar System", "Planet");
var planet_diameter = getColumn("Planets of our Solar System", "Diameter");
var planet_gravity = getColumn("Planets of our Solar System", "Gravity");

var G = 6.67430*Math.pow(10,-20);
var mass;
var radius;
var t;

function mass_func(planet) {
  for (var i=0; i < planet_names.length; i++) {
    if (planet_names[i] == planet) {
      mass = ((planet_gravity[i]/1000)*Math.pow((planet_diameter[i]/2),2))/(G);
    }
  }
  return mass;
}

function orbit_func(planet, sat_vel, height) {
  for (var i=0; i < planet_names.length; i++) {
    if (planet_names[i] == planet) {
      radius = (planet_diameter[i])/2;
    }
  }
  var esc_vel = Math.sqrt((2*G*mass_func(planet))/(height + radius));
  var orb_vel = Math.sqrt((G*mass_func(planet))/(radius));
  var orbit;
  console.log("Vel: " + sat_vel + " | Esc: " + esc_vel + " | Orb: " + orb_vel);
  if (sat_vel >= esc_vel) {
    orbit = 2;
  } else if (sat_vel >= orb_vel) {
    orbit = 1;
  } else {
    orbit = 0;
  }
  return orbit;
}

function crash(planet, sat_vel, height) {
  for (var j=0; j < planet_names.length; j++) {
    if (planet_names[j] == planet) {
      radius = (planet_diameter[j])/2;
    }
  }
  
  var acc;
  var v = sat_vel;
  var h_cur = height + radius;
  
  var dt;
  if (height > 50) {
    dt = 1;
  } else {
    dt = 0.1;
  }
  t = 0;
  while (h_cur > radius) {
    acc = +(G*mass_func(planet))/(Math.pow(h_cur, 2));
    v -= acc*dt;
    h_cur -= v*dt;
    t += dt;
    console.log("Elapsed Time: " + t + " | Height Above Surface: " + (h_cur - radius) + " | Gravitational Acceleration: " + acc);
    if (t > Math.pow(10,3)) {
      return "N/A";
    }
  }
  return t;
}

function out() {
  var name = getText("planetSelect");
  var height_glob = getNumber("heightInput");
  var sat_vel_glob = getNumber("velocityInput");
  var output_glob = orbit_func(name, sat_vel_glob, height_glob);
  
  if (output_glob == 0) {
    setText("output", "Calculating...");
    var secs_glob = crash(name, sat_vel_glob, height_glob);
    setText("output", "The given satellite will crash into the planet in " + Math.round(secs_glob*1000)/1000 + " seconds.");
  } else if (output_glob == 1) {
    setText("output", "The given satellite will fall into planetary orbit.");
  } else if (output_glob == 2) {
    setText("output", "The given satellite will neither fall into planetary orbit nor crash into the planet.");
  }
}

onEvent("planetSelect", "change", function () {
  out();
});

onEvent("heightInput", "input", function () {
  out();
});

onEvent("velocityInput", "input", function () {
  out();
});
