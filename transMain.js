/*
  This file (transMain.js) sets up a WebGL2 scene for Assignment 6 by creating
  and rendering three identical pedestals and three objects: a teapot in the
  center, a sphere on the left pedestal, and a cone on the right pedestal. The
  code initializes the shaders and VAOs, builds the shapes defined in cgIShape.js
  (cube, cylinder, cone, and sphere), places and scales them with model matrices,
  and then positions the camera slightly above and in front of the scene so that
  the viewer looks down on the pedestals in a three-quarter view similar to the
  reference image provided by the instructor.
*/





'use strict';

// Global variables that are set and used
let gl, program;

// Global declarations of objects that you will be drawing
var myTeapot = null;
var myCube = null;
var myCylinder = null;
var myCone = null;
var mySphere = null;

//
// A function that creates shapes to be drawn and creates a VAO for each
//
function createShapes() {

    myTeapot = new Teapot();
    myTeapot.VAO = bindVAO(myTeapot);

    // Instances of your shapes with subdivisions.
    myCube = new Cube(8);
    myCube.VAO = bindVAO(myCube);

    myCylinder = new Cylinder(16, 16);
    myCylinder.VAO = bindVAO(myCylinder);

    
    myCone = new Cone(32, 24);      // more radial & height divisions
    myCone.VAO = bindVAO(myCone);

    mySphere = new Sphere(48, 24);  // more slices & stacks
    mySphere.VAO = bindVAO(mySphere);
}

//
// Set up your camera and your projection matrices
//
function setUpCamera() {
    
    
    let projMatrix = glMatrix.mat4.create();
    glMatrix.mat4.perspective(projMatrix, radians(60), 1.0, 1.0, 300.0);
    gl.uniformMatrix4fv(program.uProjT, false, projMatrix);

    
    let viewMatrix = glMatrix.mat4.create();
    glMatrix.mat4.lookAt(
        viewMatrix,
        [0, 4.0, -10],   // eye position (x, y, z)
        [0, 0, 0],       // look-at point
        [0, 1, 0]        // up vector
    );
    gl.uniformMatrix4fv(program.uViewT, false, viewMatrix);
}


function drawShapes() {
    
    let modelMatrix;
    
    const pedestalBaseScale   = [2.0, 0.75, 2.0];
    const pedestalColumnScale = [1.5, 2.5, 1.5];
    const pedestalTopScale    = [2.0, 0.75, 2.0];

    
    const leftX = -3.5;
    
    // Base Cube
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [leftX, -2.875, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalBaseScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCube.VAO);
    gl.drawElements(gl.TRIANGLES, myCube.indices.length, gl.UNSIGNED_SHORT, 0);

    // Column Cylinder
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [leftX, -1.375, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalColumnScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCylinder.VAO);
    gl.drawElements(gl.TRIANGLES, myCylinder.indices.length, gl.UNSIGNED_SHORT, 0);
    
    // Top Slab Cube
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [leftX, 0.25, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalTopScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCube.VAO);
    gl.drawElements(gl.TRIANGLES, myCube.indices.length, gl.UNSIGNED_SHORT, 0);

    // Cone on the left pedestal
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [leftX, 1.125, 0]);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCone.VAO);
    gl.drawElements(gl.TRIANGLES, myCone.indices.length, gl.UNSIGNED_SHORT, 0);


    
    const centerX = 0;
    
    // Base Cube
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [centerX, -2.875, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalBaseScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCube.VAO);
    gl.drawElements(gl.TRIANGLES, myCube.indices.length, gl.UNSIGNED_SHORT, 0);

    // Column Cylinder
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [centerX, -1.375, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalColumnScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCylinder.VAO);
    gl.drawElements(gl.TRIANGLES, myCylinder.indices.length, gl.UNSIGNED_SHORT, 0);
    
    // Top Slab Cube
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [centerX, 0.25, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalTopScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCube.VAO);
    gl.drawElements(gl.TRIANGLES, myCube.indices.length, gl.UNSIGNED_SHORT, 0);

    // Teapot on center pedestal
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [centerX, 0.625, 0]);
    glMatrix.mat4.rotateY(modelMatrix, modelMatrix, radians(180.0));
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myTeapot.VAO);
    gl.drawElements(gl.TRIANGLES, myTeapot.indices.length, gl.UNSIGNED_SHORT, 0);
    
    
   
    const rightX = 3.5;
    
    // Base Cube
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [rightX, -2.875, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalBaseScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCube.VAO);
    gl.drawElements(gl.TRIANGLES, myCube.indices.length, gl.UNSIGNED_SHORT, 0);

    // Column Cylinder
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [rightX, -1.375, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalColumnScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCylinder.VAO);
    gl.drawElements(gl.TRIANGLES, myCylinder.indices.length, gl.UNSIGNED_SHORT, 0);

    // Top Slab Cube
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [rightX, 0.25, 0]);
    glMatrix.mat4.scale(modelMatrix, modelMatrix, pedestalTopScale);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(myCube.VAO);
    gl.drawElements(gl.TRIANGLES, myCube.indices.length, gl.UNSIGNED_SHORT, 0);

    // Sphere on the right pedestal
    modelMatrix = glMatrix.mat4.create();
    glMatrix.mat4.translate(modelMatrix, modelMatrix, [rightX, 1.125, 0]);
    gl.uniformMatrix4fv(program.uModelT, false, modelMatrix);
    gl.bindVertexArray(mySphere.VAO);
    gl.drawElements(gl.TRIANGLES, mySphere.indices.length, gl.UNSIGNED_SHORT, 0);
}

///////////////////////////////////////////////////////////////////
//
//   You shouldn't have to edit below this line
//
///////////////////////////////////////////////////////////////////

// Given an id, extract the contents of a shader script
// from the DOM and return the compiled shader
function getShader(id) {
  const script = document.getElementById(id);
  const shaderString = script.text.trim();

  // Assign shader depending on the type of shader
  let shader;
  if (script.type === 'x-shader/x-vertex') {
    shader = gl.createShader(gl.VERTEX_SHADER);
  }
  else if (script.type === 'x-shader/x-fragment') {
    shader = gl.createShader(gl.FRAGMENT_SHADER);
  }
  else {
    return null;
  }

  // Compile the shader using the supplied shader code
  gl.shaderSource(shader, shaderString);
  gl.compileShader(shader);

  // Ensure the shader is valid
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    return null;
  }

  return shader;
}

// Create a program with the appropriate vertex and fragment shaders
function initProgram() {
  const vertexShader = getShader('vertex-shader');
  const fragmentShader = getShader('fragment-shader');

  // Create a program
  program = gl.createProgram();
  // Attach the shaders to this program
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Could not initialize shaders');
  }

  // Use this program instance
  gl.useProgram(program);
  // We attach the location of these shader values to the program instance
  // for easy access later in the code
  program.aVertexPosition = gl.getAttribLocation(program, 'aVertexPosition');
  program.aBary           = gl.getAttribLocation(program, 'bary');
  program.uModelT         = gl.getUniformLocation(program, 'modelT');
  program.uViewT          = gl.getUniformLocation(program, 'viewT');
  program.uProjT          = gl.getUniformLocation(program, 'projT');
}

// creates a VAO and returns its ID
function bindVAO(shape) {
    //create and bind VAO
    let theVAO = gl.createVertexArray();
    gl.bindVertexArray(theVAO);
    
    // create and bind vertex buffer
    let myVertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, myVertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shape.points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aVertexPosition);
    gl.vertexAttribPointer(program.aVertexPosition, 4, gl.FLOAT, false, 0, 0);
    
    // create and bind bary buffer
    let myBaryBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, myBaryBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shape.bary), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aBary);
    gl.vertexAttribPointer(program.aBary, 3, gl.FLOAT, false, 0, 0);
    
    // Setting up the IBO
    let myIndexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, myIndexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(shape.indices), gl.STATIC_DRAW);

    // Clean
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
    
    return theVAO;
}

// We call draw to render to our canvas
function draw() {
  // Clear the scene
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    
  // draw your shapes
  drawShapes();

  // Clean
  gl.bindVertexArray(null);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
}

// Entry point to our application
function init() {
    
  // Retrieve the canvas
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) {
    console.error(`There is no canvas with id ${'webgl-canvas'} on this page.`);
    return null;
  }

  // Retrieve a WebGL context
  gl = canvas.getContext('webgl2');
  if (!gl) {
      console.error(`There is no WebGL 2.0 context`);
      return null;
    }
    
  // Set the clear color to be black
  gl.clearColor(0, 0, 0, 1);
    
  // some GL initialization
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  
  gl.cullFace(gl.BACK);
  gl.frontFace(gl.CCW);
  gl.clearColor(0.0, 0.0, 0.0, 1.0);
  gl.depthFunc(gl.LEQUAL);
  gl.clearDepth(1.0);

  // Read, compile, and link your shaders
  initProgram();
  
  // create and bind your current object
  createShapes();
  
  // set up your camera
  setUpCamera();
  
  // do a draw
  draw();
}
