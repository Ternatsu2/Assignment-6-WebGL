/*
  This file (cgIShape.js) defines the geometric building blocks used in
  transMain.js. It provides a base class, cgIShape, that stores vertex positions,
  barycentric coordinates, and indices for triangle meshes, as well as concrete
  subclasses for Cube, Cylinder, Cone, and Sphere. Each shape is created in a
  normalized coordinate system (centered at the origin with size 1x1x1) and
  tesselated according to the requested subdivisions so that WebGL can render
  them as wireframe-style surfaces using the shared shader and VAO setup.
*/




class cgIShape {
    constructor () {
        this.points = [];
        this.bary = [];
        this.indices = [];
    }
    
    addTriangle (x0,y0,z0,x1,y1,z1,x2,y2,z2) {
        var nverts = this.points.length / 4;
        
        // push first vertex
        this.points.push(x0);  this.bary.push (1.0);
        this.points.push(y0);  this.bary.push (0.0);
        this.points.push(z0);  this.bary.push (0.0);
        this.points.push(1.0);
        this.indices.push(nverts);
        nverts++;
        
        // push second vertex
        this.points.push(x1); this.bary.push (0.0);
        this.points.push(y1); this.bary.push (1.0);
        this.points.push(z1); this.bary.push (0.0);
        this.points.push(1.0);
        this.indices.push(nverts);
        nverts++
        
        // push third vertex
        this.points.push(x2); this.bary.push (0.0);
        this.points.push(y2); this.bary.push (0.0);
        this.points.push(z2); this.bary.push (1.0);
        this.points.push(1.0);
        this.indices.push(nverts);
        nverts++;
    }
}

class Cube extends cgIShape {
    
    constructor (subdivisions) {
        super();
        this.makeCube (subdivisions);
    }
    
    makeCube (subdivisions)  {
        
        if (subdivisions < 1) subdivisions = 1;
        let step = 1.0 / subdivisions;

        for (let face = 0; face < 6; face++) {
            for (let i = 0; i < subdivisions; i++) {
                for (let j = 0; j < subdivisions; j++) {
                    
                    let u = i * step - 0.5;
                    let v = j * step - 0.5;
                    let u1 = (i + 1) * step - 0.5;
                    let v1 = (j + 1) * step - 0.5;

                    let p0, p1, p2, p3;

                    if (face === 0) { // Front face (+z)
                        p0 = [u, v, 0.5]; p1 = [u1, v, 0.5]; p2 = [u1, v1, 0.5]; p3 = [u, v1, 0.5];
                        this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
                        this.addTriangle(p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                    } else if (face === 1) { // Back face (-z)
                        p0 = [u1, v, -0.5]; p1 = [u, v, -0.5]; p2 = [u, v1, -0.5]; p3 = [u1, v1, -0.5];
                        this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
                        this.addTriangle(p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                    } else if (face === 2) { // Top face (+y)
                        p0 = [u, 0.5, v1]; p1 = [u1, 0.5, v1]; p2 = [u1, 0.5, v]; p3 = [u, 0.5, v];
                        this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
                        this.addTriangle(p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                    } else if (face === 3) { // Bottom face (-y)
                        p0 = [u, -0.5, v]; p1 = [u1, -0.5, v]; p2 = [u1, -0.5, v1]; p3 = [u, -0.5, v1];
                        this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
                        this.addTriangle(p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                    } else if (face === 4) { // Right face (+x)
                        p0 = [0.5, v, u1]; p1 = [0.5, v, u]; p2 = [0.5, v1, u]; p3 = [0.5, v1, u1];
                        this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
                        this.addTriangle(p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                    } else { // Left face (-x)
                        p0 = [-0.5, v, u]; p1 = [-0.5, v, u1]; p2 = [-0.5, v1, u1]; p3 = [-0.5, v1, u];
                        this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
                        this.addTriangle(p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                    }
                }
            }
        }
    }
}


class Cylinder extends cgIShape {

    constructor (radialdivision,heightdivision) {
        super();
        this.makeCylinder (radialdivision,heightdivision);
    }
    
    makeCylinder (radialdivision,heightdivision){
        if (radialdivision < 3) radialdivision = 3;
        if (heightdivision < 1) heightdivision = 1;

        const radius = 0.5;
        const height = 1.0;
        const angleStep = 360.0 / radialdivision;
        const heightStep = height / heightdivision;

        for (let j = 0; j < heightdivision; j++) {
            const y_bottom = -0.5 + j * heightStep;
            const y_top = y_bottom + heightStep;
            for (let i = 0; i < radialdivision; i++) {
                const angle1 = radians(i * angleStep);
                const angle2 = radians((i + 1) * angleStep);
                const x1 = radius * Math.cos(angle1);
                const z1 = radius * Math.sin(angle1);
                const x2 = radius * Math.cos(angle2);
                const z2 = radius * Math.sin(angle2);
                const p1 = [x1, y_bottom, z1], p2 = [x2, y_bottom, z2], p3 = [x2, y_top, z2], p4 = [x1, y_top, z1];
                this.addTriangle(p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                this.addTriangle(p1[0], p1[1], p1[2], p3[0], p3[1], p3[2], p4[0], p4[1], p4[2]);
            }
        }

        for (let i = 0; i < radialdivision; i++) {
            const angle1 = radians(i * angleStep), angle2 = radians((i + 1) * angleStep);
            const x1 = radius * Math.cos(angle1), z1 = radius * Math.sin(angle1);
            const x2 = radius * Math.cos(angle2), z2 = radius * Math.sin(angle2);
            this.addTriangle(0, 0.5, 0, x1, 0.5, z1, x2, 0.5, z2);
            this.addTriangle(0, -0.5, 0, x2, -0.5, z2, x1, -0.5, z1);
        }
    }
}

class Cone extends cgIShape {

    constructor (radialdivision, heightdivision) {
        super();
        this.makeCone (radialdivision, heightdivision);
    }
    
    makeCone (radialdivision, heightdivision) {
        if (radialdivision < 3) radialdivision = 3;
        if (heightdivision < 1) heightdivision = 1;

        const radius = 0.5, height = 1.0, angleStep = 360.0 / radialdivision, heightStep = height / heightdivision;
        
        for (let i = 0; i < radialdivision; i++) {
            const angle1 = radians(i * angleStep), angle2 = radians((i + 1) * angleStep);
            const x1 = radius * Math.cos(angle1), z1 = radius * Math.sin(angle1);
            const x2 = radius * Math.cos(angle2), z2 = radius * Math.sin(angle2);
            this.addTriangle(0, -0.5, 0, x2, -0.5, z2, x1, -0.5, z1);
        }

        for (let j = 0; j < heightdivision; j++) {
            const y0 = -0.5 + j * heightStep, y1 = y0 + heightStep;
            const r0 = radius * (1 - (j / heightdivision)), r1 = radius * (1 - ((j + 1) / heightdivision));
            for (let i = 0; i < radialdivision; i++) {
                const angle1 = radians(i * angleStep), angle2 = radians((i + 1) * angleStep);
                const x1_0 = r0 * Math.cos(angle1), z1_0 = r0 * Math.sin(angle1);
                const x2_0 = r0 * Math.cos(angle2), z2_0 = r0 * Math.sin(angle2);
                const p0 = [x1_0, y0, z1_0], p1 = [x2_0, y0, z2_0];
                if (j === heightdivision - 1) {
                    this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], 0, 0.5, 0);
                } else {
                    const x1_1 = r1 * Math.cos(angle1), z1_1 = r1 * Math.sin(angle1);
                    const x2_1 = r1 * Math.cos(angle2), z2_1 = r1 * Math.sin(angle2);
                    const p2 = [x2_1, y1, z2_1], p3 = [x1_1, y1, z1_1];
                    this.addTriangle(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
                    this.addTriangle(p0[0], p0[1], p0[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2]);
                }
            }
        }
    }
}
    
class Sphere extends cgIShape {

    constructor (slices, stacks) {
        super();
        this.makeSphere (slices, stacks);
    }
    
    makeSphere (slices, stacks) {
        if (slices < 3) slices = 3;
        if (stacks < 2) stacks = 2;
        const radius = 0.65;
        let sphere_points = [];

        for (let i = 0; i <= stacks; i++) {
            const phi = i / stacks * Math.PI, y = radius * Math.cos(phi);
            for (let j = 0; j <= slices; j++) {
                const theta = j / slices * 2 * Math.PI;
                const x = radius * Math.sin(phi) * Math.cos(theta);
                const z = radius * Math.sin(phi) * Math.sin(theta);
                sphere_points.push(x, y, z);
            }
        }

        for (let i = 0; i < stacks; i++) {
            for (let j = 0; j < slices; j++) {
                const first = (i * (slices + 1)) + j, second = first + slices + 1;
                const v1_idx = first * 3, v2_idx = (first + 1) * 3, v3_idx = second * 3, v4_idx = (second + 1) * 3;
                const v1 = [sphere_points[v1_idx], sphere_points[v1_idx+1], sphere_points[v1_idx+2]];
                const v2 = [sphere_points[v2_idx], sphere_points[v2_idx+1], sphere_points[v2_idx+2]];
                const v3 = [sphere_points[v3_idx], sphere_points[v3_idx+1], sphere_points[v3_idx+2]];
                const v4 = [sphere_points[v4_idx], sphere_points[v4_idx+1], sphere_points[v4_idx+2]];
                
                if (i !== 0) this.addTriangle(v1[0], v1[1], v1[2], v4[0], v4[1], v4[2], v3[0], v3[1], v3[2]);
                if (i !== (stacks - 1)) this.addTriangle(v1[0], v1[1], v1[2], v3[0], v3[1], v3[2], v2[0], v2[1], v2[2]);
            }
        }
    }
}


function radians(degrees)
{
  var pi = Math.PI;
  return degrees * (pi/180);
}