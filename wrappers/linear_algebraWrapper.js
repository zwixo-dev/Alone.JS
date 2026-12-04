const Module = require("../wasm/linear_algebraWrapper");

let linear_algebra;

Module.onRuntimeInitialized = () => {
    linear_algebra = {
        lerp: Module.cwrap("lerp", "number", ["number", "number", "number"]),
        inverse_lerp: Module.cwrap("inverse_lerp", "number", ["number", "number", "number"]),
        remap: Module.cwrap("remap", "number", ["number", "number", "number", "number", "number"]),
        smoothstep: Module.cwrap("smoothstep", "number", ["number", "number", "number"]),
        smootherstep: Module.cwrap("smootherstep", "number", ["number", "number", "number"]),
        clamp: Module.cwrap("clamp", "number", ["number", "number", "number"]),
        lerp_vector: Module.cwrap("lerp_vector", null, ["number", "number", "number", "number", "number"]),
        lerp_points_2d: Module.cwrap("lerp_points_2d", null, ["number", "number", "number", "number"]),
        lerp_points_3d: Module.cwrap("lerp_points_3d", null, ["number", "number", "number", "number"]),
        rotate_point_2d: Module.cwrap("rotate_point_2d", null, ["number", "number", "number", "number"]),
        scale_point_2d: Module.cwrap("scale_point_2d", null, ["number", "number", "number", "number", "number"]),
        translate_point_2d: Module.cwrap("translate_point_2d", null, ["number", "number", "number", "number", "number"]),
        shear_point_2d: Module.cwrap("shear_point_2d", null, ["number", "number", "number", "number", "number"]),
        reflect_point_2d: Module.cwrap("reflect_point_2d", null, ["number", "number", "number", "number", "number"]),
        transform_point_2d: Module.cwrap("transform_point_2d", null, ["number", "number", "number", "number", "number", "number", "number", "number"]),
        rotate_around_point_2d: Module.cwrap("rotate_around_point_2d", null, ["number", "number", "number", "number", "number", "number"]),
        rotate_vector_2d: Module.cwrap("rotate_vector_2d", null, ["number", "number", "number", "number"]),
        rotate_point_3d_x: Module.cwrap("rotate_point_3d_x", null, ["number", "number", "number", "number", "number"]),
        rotate_point_3d_y: Module.cwrap("rotate_point_3d_y", null, ["number", "number", "number", "number", "number"]),
        rotate_point_3d_z: Module.cwrap("rotate_point_3d_z", null, ["number", "number", "number", "number", "number"]),
        rotate_point_3d: Module.cwrap("rotate_point_3d", null, ["number", "number", "number", "number", "number", "number", "number"]),
        scale_point_3d: Module.cwrap("scale_point_3d", null, ["number", "number", "number", "number", "number", "number", "number"]),
        translate_point_3d: Module.cwrap("translate_point_3d", null, ["number", "number", "number", "number", "number", "number", "number"]),
        reflect_point_3d: Module.cwrap("reflect_point_3d", null, ["number", "number", "number", "number", "number", "number", "number"]),
        rotate_around_point_3d: Module.cwrap("rotate_around_point_3d", null, ["number", "number", "number", "number", "number", "number", "number", "number", "number", "number"]),
        transform_point_3d: Module.cwrap("transform_point_3d", null, ["number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number"]),
        cartesian_to_polar: Module.cwrap("cartesian_to_polar", null, ["number", "number", "number"]),
        polar_to_cartesian: Module.cwrap("polar_to_cartesian", null, ["number", "number", "number"]),
        cartesian_to_spherical: Module.cwrap("cartesian_to_spherical", null, ["number", "number", "number", "number"]),
        spherical_to_cartesian: Module.cwrap("spherical_to_cartesian", null, ["number", "number", "number", "number"]),
        cartesian_to_cylindrical: Module.cwrap("cartesian_to_cylindrical", null, ["number", "number", "number", "number"]),
        cylindrical_to_cartesian: Module.cwrap("cylindrical_to_cartesian", null, ["number", "number", "number", "number"]),
        world_to_screen_2d: Module.cwrap("world_to_screen_2d", null, ["number", "number", "number", "number", "number", "number", "number", "number", "number"]),
        screen_to_world_2d: Module.cwrap("screen_to_world_2d", null, ["number", "number", "number", "number", "number", "number", "number", "number", "number"]),
        world_to_ndc: Module.cwrap("world_to_ndc", null, ["number", "number", "number", "number", "number", "number", "number", "number", "number", "number"]),
        ndc_to_screen: Module.cwrap("ndc_to_screen", null, ["number", "number", "number", "number", "number", "number"]),
        screen_to_ndc:  Module.cwrap("screen_to_ndc", null, ["number", "number", "number", "number", "number", "number"]),
        perspective_project: Module.cwrap("perspective_project", null, ["number", "number", "number", "number", "number", "number"]),
        perspective_divide: Module.cwrap("perspective_divide", null, ["number", "number", "number", "number", "number"]),
        orthographic_project: Module.cwrap("orthographic_project", null, ["number", "number", "number", "number", "number", "number", "number", "number", "number"]),
        perspective_project_screen: Module.cwrap("perspective_project_screen", null, ["number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number"]),
        linear_combination: Module.cwrap("linear_combination", null, ["number", "number", "number", "number", "number"]),
        is_linear_independent: Module.cwrap("linear_combination", "number", ["number", "number", "number"]),
    }

    const vector_A = [0.0, 0.0];
    const vector_B = [10.0, 10.0];

    console.log("==================== wrappers Test ====================\n")
    console.log("Lerp func : ", lerp(0, 10, 0.5));
    console.log("inverse_lerp func : ", inverse_lerp(0, 10, 25));
    console.log("remap func : ", remap(5, 0, 10, 0, 100));
    console.log("smoothstep : ", smoothstep(0, 1, 0.4));
    console.log("smootherstep : ", smootherstep(0, 1, 0.4));
    console.log("clamp : ", clamp(20, 5, 30))
    console.log("lerp_vector : ", lerp_vector(vector_A, vector_B, 0.5));
    console.log("lerp_points_2d : ", lerp_points_2d([-5, 2], [5, -2], 0.25));
    console.log("lerp_points_3d : ", lerp_points_3d([1, 2, 3], [4, 6, 11], 0.25));
    console.log("rotate_point_2d : ", rotate_point_2d(1, 0, angle=Math.PI/2));
    console.log("scale_point_2d : ", scale_point_2d(x=2, y=3, scale_x=2, scale_y=3));
    console.log("translate_point_2d : ", translate_point_2d(x=1, y=2, tx=4, ty=6));
    console.log("shear_point_2d : ", shear_point_2d(x=2 , y=3 , shear_x=1.5 , shear_y=2));
    console.log("reflect_point_2d : ", reflect_point_2d(x=3 , y=4 , axis_x=3, axis_y=-4));
    console.log("transform_point_2d : ", transform_point_2d(x=2 , y= 4, tx=4, ty=2, rotation=20*Math.PI/180, scale_x=3, scale_y=5));
    console.log("rotate_around_point_2d : ", rotate_around_point_2d(x=1, y= 0, center_x= 0, center_y= 0, angle= 90 * Math.PI / 180));
    console.log("rotate_vector_2d : ", rotate_vector_2d(x=2, y=3, angle=90*Math.PI/180));
    console.log("rotate_point_3d_x : ", rotate_point_3d_x(x= 2, y= 4, z= 511, angle= 114*Math.PI/180));
    console.log("rotate_point_3d_y : ", rotate_point_3d_y(x= 2, y=4, z= 511 , angle=90 * Math.PI / 180));
    console.log("rotate_point_3d_z : ", rotate_point_3d_z(x= 2, y=4, z= 511 , angle=90 * Math.PI / 180));
    console.log("rotate_point_3d : ", rotate_point_3d(x=2 , y=4 , z=511 , angle_x=90 * Math.PI / 180, angle_y=90 * Math.PI / 180, angle_z=90 * Math.PI / 180));
    console.log("scale_point_3d : ", scale_point_3d(x=2, y=3, z=4, scale_x=1.5, scale_y=2, scale_z=0.5));
    console.log("translate_point_3d : ", translate_point_3d(x=2, y=3, z=5, tx=4, ty=7, tz=9));
    console.log("reflect_point_3d : ", reflect_point_3d(x= 2, y=3, z=1, nx=2, ny=4, nz=5)); // NOT CORRECT for now
    console.log("rotate_around_point_3d  : ", rotate_around_point_3d(x=2, y=3, z=4, cx=1, cy=1, cz=1, angle_x=90 * Math.PI/180, angle_y=0, angle_z=0));
    console.log("transform_point_3d : ", transform_point_3d(x=1, y=1, z=0, tx=5, ty=5, tz=5, rx=0, ry=0, rz=90 * Math.PI / 180, sx=2, sy=3, sz=1));
    console.log("cartesian_to_polar : ", cartesian_to_polar(x= 2, y=4));
    console.log("polar_to_cartesian : ", polar_to_cartesian(radius=4, angle=90*Math.PI/180));
    console.log("cartesian_to_spherical : ", cartesian_to_spherical(x=2, y=4, z=5));
    console.log("spherical_to_cartesian : ", spherical_to_cartesian(radius=6.708203932499369, theta=1.1071487177940904, phi=0.7297276562269664));
    console.log("cartesian_to_cylindrical : ", cartesian_to_cylindrical(x=3, y=4, z=5));
    console.log("cylindrical_to_cartesian: ", cylindrical_to_cartesian(radius=4, angle=80*Math.PI/180, height=80));
    console.log("world_to_screen_2d : ", world_to_screen_2d(x=200, y=150, camera_x=100, camera_y=100, zoom=2.0, screen_width=800, screen_height=600));
    console.log("screen_to_world_2d : ", screen_to_world_2d(screen_x=300, screen_y=200, camera_x=500, camera_y=500, zoom=0.5, screen_width=800, screen_height=600));
    console.log("world_to_ndc : ", world_to_ndc(x=200, y=-75, z=15, viewport_width=800, viewport_height=600, near_plane=10, far_plane=110));
    console.log("ndc_to_screen : ", ndc_to_screen(x=0.5, y=-0.5, screen_width=800, screen_height=600));
    console.log("screen_to_ndc : ", screen_to_ndc(x=0, y=0, screen_width=800, screen_height=600));
    console.log("perspective_project : ", perspective_project(x=2, y=-4, z=50, focal_length=50));
    console.log("perspective_divide : ", perspective_divide(x=2, y=-1.5, z=1));
    console.log("orthographic_project : ", orthographic_project(x=-10, y=5, z=1, left=-10, right=10, bottom=-5, top=5, near_plane=1, far_plane=100));
    console.log("perspective_project_screen : ", perspective_project_screen(x=0, y=0, z=10,
                                                                            fov=Math.PI/2, aspect_ratio=(4/3),
                                                                             near_plane=1, far_plane=100,
                                                                              screen_width=800, screen_height=600));
}


// lerp
function lerp(a, b, t) {
    // lerp result
    const lerp = linear_algebra.lerp(a, b, t);

    return lerp;
}

// inverse_lerp
function inverse_lerp(a, b, value) {
    // inverse_lerp resut 
    const inverse_lerp = linear_algebra.inverse_lerp(a, b, value);

    return inverse_lerp;
}

// remap
function remap(value, in_min, in_max, out_min, out_max) {
    // remap result
    const remap = linear_algebra.remap(value, in_min, in_max, out_min, out_max);

    return remap;
}

// smoothstep
function smoothstep(edge0, edge1, x) {
    // smoothstep result
    const smoothstep = linear_algebra.smoothstep(edge0, edge1, x)

    return smoothstep;
}

// smootherstep
function smootherstep(edge0, edge1, x) {
    // smootherstep result
    const smootherstep = linear_algebra.smootherstep(edge0, edge1, x);

    return smootherstep;
}

// clamp
function clamp(value, min, max) {
    // clamp result
    const clamp = linear_algebra.clamp(value, min, max);

    return clamp;
}

// ----------------------------------------------------------
// func to allocate memory
function allocateMemory(size, vector) {
    const pointer = Module._malloc(size * 8);

    Module.HEAPF64.set(vector, pointer / 8);

    return pointer;
}
// func to liberate
function liberation(pointer) {
    Module._free(pointer);
}
// ----------------------------------------------------------

// lerp_vector
function lerp_vector(vectorA, vectorB, t) {
    if (!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const pointerA = allocateMemory(vectorA.length, vectorA);
    const pointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!pointerA || !pointerB || !outputPointer){
        liberation(pointerA);
        liberation(pointerB);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.lerp_vector(vectorA.length, pointerA, pointerB, t, outputPointer);
        //  lerp_vector result
        const lerp_vector = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );

        return lerp_vector;
    } finally{
        liberation(pointerA);
        liberation(pointerB);
        liberation(outputPointer);
    }
}

// lerp_points_2d
function lerp_points_2d(vectorA, vectorB, t) {
    if (!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== 2 || vectorB.length !== 2) return NaN;

    const pointerA = allocateMemory(vectorA.length, vectorA);
    const pointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!pointerA || !pointerB || !outputPointer){
        liberation(pointerA);
        liberation(pointerB);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.lerp_points_2d(pointerA, pointerB, t, outputPointer);

        const lerp_points_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );
    
        return lerp_points_2d;
    } finally{
        liberation(pointerA);
        liberation(pointerB);
        liberation(outputPointer);
    }    
}

// lerp_points_3d
function lerp_points_3d(vectorA, vectorB, t){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== 3 || vectorB.length !== 3) return NaN;

    const pointerA = allocateMemory(vectorA.length, vectorA);
    const pointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!pointerA || !pointerB || !outputPointer){
        liberation(pointerA);
        liberation(pointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.lerp_points_3d(pointerA, pointerB, t, outputPointer);

        const lerp_points_3d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );

        return lerp_points_3d;
    } finally{
        liberation(pointerA);
        liberation(pointerB);
        liberation(outputPointer);
    }
}

// rotate_point_2d
function rotate_point_2d(x_pos, y_pos, angle){
    const positions = [x_pos, y_pos];
    const outputPointer =  Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_point_2d(positions[0], positions[1], angle, outputPointer);

        const rotate_point_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );
    
        return rotate_point_2d;
    } finally{
        liberation(outputPointer);
    }
}

// scale_point_2d
function scale_point_2d(x, y, scale_x, scale_y){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.scale_point_2d(positions[0], positions[1], scale_x, scale_y, outputPointer);
    
        const scale_point_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length  
            )
        );

        return scale_point_2d;
    } finally{
        liberation(outputPointer);
    }
}

// translate_point_2d
function translate_point_2d(x, y, tx, ty){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberatio(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.translate_point_2d(positions[0], positions[1], tx, ty, outputPointer);

        const translate_point_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );

        return translate_point_2d;
    } finally{
        liberation(translate_point_2d);
    }
}

// shear_point_2d
function shear_point_2d(x, y, shear_x, shear_y){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.shear_point_2d(positions[0], positions[1], shear_x, shear_y, outputPointer);

        const shear_point_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );
    
        return shear_point_2d;
    } finally{
        liberation(outputPointer);
    }
}

// reflect_point_2d
function reflect_point_2d(x, y, axis_x, axis_y){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.reflect_point_2d(positions[0], positions[1], axis_x, axis_y, outputPointer);

        const reflect_point_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );
        
        return reflect_point_2d;
    } finally{
        liberation(outputPointer);
    }
}

// transform_point_2d
function transform_point_2d(x, y, tx, ty, rotation, scale_x, scale_y){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }
    try{
        linear_algebra.transform_point_2d(positions[0], positions[1], tx, ty, rotation, scale_x, scale_y, outputPointer);

        const transform_point_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );

        return transform_point_2d;
    } finally{
        liberation(outputPointer);
    }
}

// rotate_around_point_2d
function rotate_around_point_2d(x, y, center_x, center_y, angle){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_around_point_2d(positions[0], positions[1],center_x, center_y, angle, outputPointer);

        const rotate_around_point_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );
    
        return rotate_around_point_2d;
    } finally{
        liberation(outputPointer);
    }
}

// rotate_vector_2d
function rotate_vector_2d(x, y, angle){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_vector_2d(positions[0], positions[1], angle, outputPointer);

        const rotate_vector_2d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );

        return rotate_vector_2d;
    } finally{
        liberation(outputPointer);
    }
}

// rotate_point_3d_x
function rotate_point_3d_x(x, y, z, angle){
    const positions = [x, y,  z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_point_3d_x(positions[0], positions[1], positions[2], angle, outputPointer);
        const rotate_point_3d_x = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length
            )
        );

        return rotate_point_3d_x;
    } finally{
        liberation(outputPointer);
    }
}

// rotate_point_3d_y
function rotate_point_3d_y(x, y, z, angle){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_point_3d_y(positions[0], positions[1], positions[2], angle, outputPointer);

        const rotate_point_3d_y = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );

        return rotate_point_3d_y
    } finally{
        liberation(outputPointer);
    }
}

// rotate_point_3d_z
function rotate_point_3d_z(x, y, z, angle){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_point_3d_z(positions[0], positions[1], positions[2], angle, outputPointer);

        const rotate_point_3d_z = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );
    return rotate_point_3d_z;
    } finally{
        liberation(outputPointer);
    }

}

// rotate_point_3d
function rotate_point_3d(x, y, z, angle_x, angle_y, angle_z){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_point_3d(positions[0], positions[1], positions[2], angle_x, angle_y, angle_z, outputPointer);

        const rotate_point_3d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );

        return rotate_point_3d;
    } finally{
        liberation(outputPointer);
    }

}

// scale_point_3d
function scale_point_3d(x, y, z, scale_x, scale_y, scale_z){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.scale_point_3d(positions[0], positions[1], positions[2], scale_x, scale_y, scale_z, outputPointer);

        const scale_point_3d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );
        
        return scale_point_3d;
    } finally{
        liberation(outputPointer);
    }
}

// translate_point_3d
function translate_point_3d(x, y, z, tx, ty, tz){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.translate_point_3d(positions[0], positions[1], positions[2], tx, ty, tz, outputPointer);

        const translate_point_3d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );

        return translate_point_3d;
    } finally{
        liberation(outputPointer);
    }
}

// reflect_point_3d
function reflect_point_3d(x, y, z, nx, ny, nz){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.reflect_point_3d(positions[0], positions[1], positions[2], nx, ny, nz, outputPointer);

        const reflect_point_3d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );

        return reflect_point_3d;
    } finally{
        liberation(outputPointer);
    }
}

// rotate_around_point_3d
function rotate_around_point_3d(x, y, z, cx, cy, cz, angle_x, angle_y, angle_z){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.rotate_around_point_3d(positions[0], positions[1], positions[2], cx, cy, cz, angle_x, angle_y, angle_z, outputPointer);

        const rotate_around_point_3d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );
        
        return rotate_around_point_3d;
    } finally{
        liberation(outputPointer);
    }
}

// transform_point_3d
function transform_point_3d(x, y, z, tx, ty, tz, rx, ry, rz, sx, sy, sz){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.transform_point_3d(positions[0], positions[1], positions[2], tx, ty, tz, rx, ry, rz, sx, sy, sz, outputPointer);

        const transform_point_3d = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );
        
        return transform_point_3d;
    } finally{
        liberation(outputPointer);
    }
}

// cartesian_to_polar
function cartesian_to_polar(x, y){
    const positions = [x, y];
    const outputPointer = Module._malloc(positions.length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.cartesian_to_polar(positions[0], positions[1], outputPointer);

        const cartesian_to_polar = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );

        return cartesian_to_polar;
    } finally{
        liberation(outputPointer);
    }
}

// polar_to_cartesian
function polar_to_cartesian(radius, angle){    
    const outputPointer = Module._malloc([radius, angle].length * 8); 

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.polar_to_cartesian(radius, angle, outputPointer);

        const polar_to_cartesian = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + [radius, angle].length      
            )
        );

    return polar_to_cartesian;
    } finally{
        liberation(outputPointer);
    }
}

// cartesian_to_spherical
function cartesian_to_spherical(x, y, z){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8); 

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.cartesian_to_spherical(positions[0], positions[1], positions[2], outputPointer);

        const cartesian_to_spherical = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );

        return cartesian_to_spherical;
    } finally{
        liberation(outputPointer);
    }
}

// spherical_to_cartesian
function spherical_to_cartesian(radius, theta, phi){
    const outputPointer = Module._malloc([radius, theta, phi].length * 8); 

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.spherical_to_cartesian(radius, theta, phi, outputPointer);

        const spherical_to_cartesian = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + [radius, theta, phi].length      
            )
        );

        return spherical_to_cartesian;
    } finally{
        liberation(outputPointer);
    }
}

// cartesian_to_cylindrical
function cartesian_to_cylindrical(x, y, z){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8); 

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.cartesian_to_cylindrical(positions[0], positions[1], positions[2], outputPointer);

        const cartesian_to_cylindrical = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );
        
        return cartesian_to_cylindrical;
    } finally{
        liberation(outputPointer);
    }    
}

// cylindrical_to_cartesian
function cylindrical_to_cartesian(radius, angle, height){
    const outputPointer = Module._malloc([radius, angle, height].length * 8);

    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.cylindrical_to_cartesian(radius, angle, height, outputPointer);

        const cylindrical_to_cartesian = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + [radius, angle, height].length      
            )
        );
        
        return cylindrical_to_cartesian;
    } finally{
        liberation(outputPointer);
    }
}

// world_to_screen_2d
function world_to_screen_2d(x, y, camera_x, camera_y, zoom, screen_width, screen_height){
    const screen_x_pointer = Module._malloc(8);
    const screen_y_pointer = Module._malloc(8);

    if(!screen_x_pointer || !screen_y_pointer){
        liberation(screen_x_pointer);
        liberation(screen_y_pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.world_to_screen_2d(x, y, camera_x, camera_y, zoom, screen_width, screen_height, screen_x_pointer, screen_y_pointer);

        const world_to_screen_2d = [
            Module.HEAPF64[screen_x_pointer / 8],
            Module.HEAPF64[screen_y_pointer / 8]
        ];
    
        return world_to_screen_2d;
    } finally{
        liberation(screen_x_pointer);
        liberation(screen_y_pointer);
    }
}

// screen_to_world_2d
function screen_to_world_2d(screen_x, screen_y, camera_x, camera_y, zoom, screen_width, screen_height){
    const world_x_pointer = Module._malloc(8);
    const world_y_pointer = Module._malloc(8);

    if(!world_x_pointer || !world_y_pointer){
        liberation(world_x_pointer);
        liberation(world_y_pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.screen_to_world_2d(screen_x, screen_y, camera_x, camera_y, zoom, screen_width, screen_height, world_x_pointer, world_y_pointer);

        const screen_to_world_2d = [
            Module.HEAPF64[world_x_pointer / 8],
            Module.HEAPF64[world_y_pointer / 8]
        ];
        return screen_to_world_2d;
    } finally{
        liberation(world_x_pointer);
        liberation(world_y_pointer);
    } 
}

// world_to_ndc
function world_to_ndc(x, y, z, viewport_width, viewport_height, near_plane, far_plane){
    const NDC_x_pointer = Module._malloc(8);
    const NDC_y_pointer = Module._malloc(8);
    const NDC_z_pointer = Module._malloc(8);

    if(!NDC_x_pointer || !NDC_y_pointer || !NDC_z_pointer){
        liberation(NDC_x_pointer);
        liberation(NDC_y_pointer);
        liberation(NDC_z_pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.world_to_ndc(x, y, z, viewport_width, viewport_height, near_plane, far_plane, NDC_x_pointer, NDC_y_pointer, NDC_z_pointer); 

        const world_to_ndc = [
            Module.HEAPF64[NDC_x_pointer / 8],
            Module.HEAPF64[NDC_y_pointer / 8],
            Module.HEAPF64[NDC_z_pointer / 8],
        ];
    
        return world_to_ndc;
    } finally{
        liberation(NDC_x_pointer);
        liberation(NDC_y_pointer);
        liberation(NDC_z_pointer);
    }
}

// ndc_to_screen
function ndc_to_screen(x, y, screen_width, screen_height){
    const screen_x = Module._malloc(8); 
    const screen_y = Module._malloc(8); 

    if(!screen_x || !screen_y){
        liberation(screen_x);
        liberation(screen_y);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.ndc_to_screen(x, y, screen_width, screen_height, screen_x, screen_y);

        const ndc_to_screen = [
            Module.HEAPF64[screen_x / 8],
            Module.HEAPF64[screen_y / 8]
        ];
        
    return ndc_to_screen;
    } finally{
        liberation(screen_x);
        liberation(screen_y);
    }
}

// screen_to_ndc
function screen_to_ndc(x, y, screen_width, screen_height){
    const ndc_x_pointer = Module._malloc(8);
    const ndc_y_pointer = Module._malloc(8);

    if(!ndc_x_pointer || !ndc_y_pointer){
        liberation(ndc_x_pointer);
        liberation(ndc_y_pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.screen_to_ndc(x, y, screen_width, screen_height, ndc_x_pointer, ndc_y_pointer);

        const screen_to_ndc = [
            Module.HEAPF64[ndc_x_pointer / 8],
            Module.HEAPF64[ndc_y_pointer / 8]
        ];

        return screen_to_ndc;
    } finally{
        liberation(ndc_x_pointer);
        liberation(ndc_y_pointer);
    }
}

// perspective_project
function perspective_project(x, y, z, focal_length){
    const projected_x_pointer = Module._malloc(8);
    const projected_y_pointer = Module._malloc(8);

    if(!projected_x_pointer || !projected_y_pointer){
        liberation(projected_x_pointer);
        liberation(projected_y_pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.perspective_project(x, y, z, focal_length, projected_x_pointer, projected_y_pointer);

        const perspective_project = [
            Module.HEAPF64[projected_x_pointer / 8],
            Module.HEAPF64[projected_y_pointer / 8],
        ];
        
        return perspective_project;
    } finally{
        liberation(projected_x_pointer);
        liberation(projected_y_pointer);
    }
}

// perspective_divide
function perspective_divide(x, y, z){
    const projected_x_pointer = Module._malloc(8);
    const projected_y_pointer = Module._malloc(8);
    
    if(!projected_x_pointer || !projected_y_pointer){
        liberation(projected_x_pointer);
        liberation(projected_y_pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.perspective_divide(x, y, z, projected_x_pointer, projected_y_pointer);

        const perspective_divide = [
            Module.HEAPF64[projected_x_pointer / 8],
            Module.HEAPF64[projected_y_pointer / 8]
        ];
        
        return perspective_divide;
    } finally{
        liberation(projected_x_pointer);
        liberation(projected_y_pointer);
    }
}

// orthographic_project
function orthographic_project(x, y, z, left, right, bottom, top, near_plane, far_plane){
    const positions = [x, y, z];
    const outputPointer = Module._malloc(positions.length * 8);
    
    if(!outputPointer){
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.orthographic_project(positions[0], positions[1], positions[2], left, right, bottom, top, near_plane, far_plane, outputPointer);

        const orthographic_project = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + positions.length      
            )
        );
    
        return orthographic_project;
    } finally{
        liberation(outputPointer);
    }
}

// perspective_project_screen
function perspective_project_screen(x, y, z, fov, aspect_ratio, near_plane, far_plane, screen_width, screen_height){
    const screen_x_pointer = Module._malloc(8);
    const screen_y_pointer = Module._malloc(8);
    const screen_z_pointer = Module._malloc(8);

    if(!screen_x_pointer || !screen_y_pointer || !screen_z_pointer){
        liberation(screen_x_pointer);
        liberation(screen_y_pointer);
        liberation(screen_z_pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        linear_algebra.perspective_project_screen(x, y, z, fov, aspect_ratio, near_plane, far_plane, screen_width, screen_height, screen_x_pointer, screen_y_pointer, screen_z_pointer);

        const perspective_project_screen = [
            Module.HEAPF64[screen_x_pointer / 8],
            Module.HEAPF64[screen_y_pointer / 8],
            Module.HEAPF64[screen_z_pointer / 8]
        ];

        return perspective_project_screen;
    } finally{        
        liberation(screen_x_pointer);
        liberation(screen_y_pointer);
        liberation(screen_z_pointer);
    }
}

