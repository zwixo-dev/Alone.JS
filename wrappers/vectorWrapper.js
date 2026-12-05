if (typeof Module === "undefined") {
    global.Module = require("../wasm/vectors.js");
}

let vectors;

Module.onRuntimeInitialized = () => {
    vectors = {
        vector_magnitude: Module.cwrap("vector_magnitude", "number", ["number", "number"]),
        vector_normalize: Module.cwrap("vector_normalize", null, ["number", "number", "number"]),
        vector_dot_product: Module.cwrap("vector_dot_product", "number", ["number", "number", "number"]),
        vector_cross_product: Module.cwrap("vector_cross_product", null, ["number", "number", "number"]),
        vector_add: Module.cwrap("vector_add", null, ["number", "number", "number", "number"]),
        vector_subtract: Module.cwrap("vector_subtract", null, ["number", "number", "number", "number"]),
        vector_scalar_multiply: Module.cwrap("vector_scalar_multiply", null, ["number", "number", "number", "number"]),
        vector_scalar_divide: Module.cwrap("vector_scalar_divide", null, ["number", "number", "number", "number"]),
        vector_distance: Module.cwrap("vector_distance", "number", ["number", "number", "number"]),
        vector_angle: Module.cwrap("vector_angle", "number", ["number", "number"]),
        vector_cosine_similarity: Module.cwrap("vector_cosine_similarity", "number", ["number", "number"]),
        vector_projection: Module.cwrap("vector_projection", null, ["number", "number", "number", "number"]),
        vector_rejection: Module.cwrap("vector_rejection", null, ["number", "number", "number", "number"]),
        vector_sum: Module.cwrap("vector_sum", "number", ["number", "number"]),
        vector_mean: Module.cwrap("vector_mean", "number", ["number", "number"]),
        vector_max: Module.cwrap("vector_max", "number", ["number", "number"]),
        vector_min: Module.cwrap("vector_min", "number", ["number", "number"]),
        vector_l1_norm: Module.cwrap("vector_l1_norm", "number", ["number", "number"]),
        vector_infinity_norm: Module.cwrap("vector_infinity_norm", "number", ["number", "number"]),
        vector_is_zero: Module.cwrap("vector_is_zero", "number", ["number", "number"]),
        vector_is_unit: Module.cwrap("vector_is_unit", "number", ["number", "number"]),
        vector_is_orthogonal: Module.cwrap("vector_is_orthogonal", "number", ["number", "number", "number"]),
        vector_is_parallel: Module.cwrap("vector_is_parallel", "number", ["number", "number", "number"]),
        vector_variance: Module.cwrap("vector_variance", "number", ["number", "number"]),
        vector_standard_deviation: Module.cwrap("vector_standard_deviation", "number", ["number", "number", "number"]),
        vector_reverse: Module.cwrap("vector_reverse", null, ["number", "number", "number"]),
        vector_sort_ascending: Module.cwrap("vector_sort_ascending", null, ["number", "number", "number"]),
        vector_sort_descending: Module.cwrap("vector_sort_descending", null, ["number", "number", "number"]),
        vector_hadamard_product_sum: Module.cwrap("vector_hadamard_product_sum", "number", ["number", "number"]),
        vector_hadamard_product: Module.cwrap("vector_hadamard_product", null, ["number", "number", "number", "number"]),
        vector_abs: Module.cwrap("vector_abs", null, ["number", "number", "number"]),
        vector_negate: Module.cwrap("vector_negate", null, ["number", "number", "number"]),
        vector_power: Module.cwrap("vector_power", null, ["number", "number", "number", "number"]),
        vector_sqrt: Module.cwrap("vector_sqrt", null, ["number", "number", "number"]),
    }


    const v =  [1, 2, 3];
    const vA = [1, 2, 3];
    const vB = [4, 5, 6];
    const vC = [1, 3, 5, 7, 9, 10, 19]
    const vD = [-1, 19, -18, 19]
    console.log("vector_magnitude : ",vector_magnitude(v));
    console.log("vector_normalize", vector_normalize(vA));
    console.log("vector_dot_product : ", vector_dot_product(vA, vB));
    console.log("vector_cross_product:", vector_cross_product(vA, vB));
    console.log("vector_add : ", vector_add(vA, vB)); 
    console.log("vector_subtract : ", vector_subtract(vA, vB));
    console.log("vector_scalar_multiply : ", vector_scalar_multiply(3, v));
    console.log("vector_scalar_divide :", vector_scalar_divide(2, v));
    console.log("vector_distance : ", vector_distance(vA, vB));
    console.log("vector_angle : ", vector_angle(vA, vB));
    console.log("vector_cosine_similarity : ", vector_cosine_similarity(vA, vB));
    console.log("vector_projection : ", vector_projection(vA, vB));
    console.log("vector_rejection : ", vector_rejection(vA, vB));
    console.log("vector_sum : ", vector_sum(v));
    console.log("vector_mean :", vector_mean(vA));
    console.log("vector_max : ", vector_max(vA));
    console.log("vector_min : ", vector_min(vA));
    console.log("vector_l1_norm :", vector_l1_norm(vA));
    console.log("vector_infinity_norm : ", vector_infinity_norm(vA));
    console.log("vector_is_zero : ", vector_is_zero(vA));
    console.log("vector_is_unit : ", vector_is_unit(vA));
    console.log("vector_is_orthogonal : ", vector_is_orthogonal(vA, vB));
    console.log("vector_is_parallel : ", vector_is_parallel(vA, vB));
    console.log("vector_variance sample : ", vector_variance(vA, 1));
    console.log("vector_variance popu... : ", vector_variance(vA, 0));
    console.log("vector_standard_deviation sample : ",vector_standard_deviation(vA, 1));
    console.log("vector_standard_deviation popu.. : ",vector_standard_deviation(vA, 0));
    console.log("vector_reverse : ", vector_reverse(v));
    console.log("vector_sort_ascending : ", vector_sort_ascending(vC));
    console.log("vector_sort_descending : ", vector_sort_descending(vC));
    console.log("vector_hadamard_product : ", vector_hadamard_product(vA, vB));    
    console.log("vector_abs : ", vector_abs(vD));
    console.log("vector_negate : ", vector_negate(vD));
    console.log("vector_power : ", vector_power(vA, 2));
    console.log("vector_sqrt : ", vector_sqrt(vA));
}

// func to allocate memory
function allocateMemory(size, vector){
  const pointer = Module._malloc(size * 8);

  Module.HEAPF64.set(vector, pointer / 8);

  return pointer;
}

// func to liberate
function liberation(pointer){
    Module._free(pointer);
}


// vector_magnitude
function vector_magnitude(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;
    
    const pointer = allocateMemory(vector.length, vector);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_magnitude = vectors.vector_magnitude(vector.length, pointer);
        return vector_magnitude;
    }finally{
        liberation(pointer);
    }
}

// vector_normalize
function vector_normalize(vector) {
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }   

    try{
        vectors.vector_normalize(vector.length, inputPointer, outputPointer);

        const vector_normalize = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );

        return vector_normalize;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
}

// vector_dot_product
function vector_dot_product(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const pointerA = allocateMemory(vectorA.length, vectorA);
    const pointerB = allocateMemory(vectorB.length, vectorB);
    
    if(!pointerA || !pointerB){
        liberation(pointerA);
        liberation(pointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_dot_product = vectors.vector_dot_product(vectorA.length, pointerA, pointerB);
        return vector_dot_product;
    } finally{
        liberation(pointerA);
        liberation(pointerB);
    }
}

// vector_cross_product
function vector_cross_product(vectorA, vectorB) {
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const pointerA = allocateMemory(vectorA.length, vectorA);
    const pointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8); // so they have the same length : we can use the length of one of them

    if(!pointerA || !pointerB){
        liberation(pointerA);
        liberation(pointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_cross_product(pointerA, pointerB, outputPointer);

        const result = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );

        return result;
    } finally{
        liberation(pointerA);
        liberation(pointerB);
        liberation(outputPointer);
    }
}

// vector_add
function vector_add(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    // else : we complete

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!inputPointerA || !inputPointerB || !outputPointer){
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_add(vectorA.length, inputPointerA, inputPointerB, outputPointer);

        const vector_add = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );
    
        return vector_add;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
    }
}

// vector_subtract
function vector_subtract(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorA.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!inputPointerA || !inputPointerB || !outputPointer){
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_subtract(vectorA.length, inputPointerA, inputPointerB, outputPointer);

        const vector_subtract = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );

        return vector_subtract
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
    }    
}

// vector_scalar_multiply
function vector_scalar_multiply(scalar, vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_scalar_multiply(vector.length, scalar, inputPointer, outputPointer);

        const vector_scalar_multiply = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );
    
        return vector_scalar_multiply;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
}

// vector_scalar_divide
function vector_scalar_divide(scalar, vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer  = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_scalar_divide(vector.length, scalar, inputPointer, outputPointer);

        const vector_scalar_divide = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        ); 
    
        return vector_scalar_divide;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }    
}

// vector_distance
function vector_distance(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA); 
    const inputPointerB = allocateMemory(vectorB.length, vectorB);

    if(!inputPointerA || !inputPointerB){
        liberation(inputPointerA);
        liberation(inputPointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_distance = vectors.vector_distance(vectorA.length, inputPointerA, inputPointerB);
        return vector_distance;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
    }
}

// vector_angle
function vector_angle(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB);

    if(!inputPointerA || !inputPointerB){
        liberation(inputPointerA);
        liberation(inputPointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_angle = vectors.vector_angle(vectorA.length, inputPointerA, inputPointerB);
        return vector_angle;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
    }
}

// vector_cosine_similarity
function vector_cosine_similarity(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB);

    if(!inputPointerA || !inputPointerB){
        liberation(inputPointerA);
        liberation(inputPointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_cosine_similarity = vectors.vector_cosine_similarity(vectorA.length, inputPointerA, inputPointerB);
        return vector_cosine_similarity;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
    }
}

// vector_projection
function vector_projection(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!inputPointerA || !inputPointerB || !outputPointer){
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_projection(vectorA.length, inputPointerA, inputPointerB, outputPointer);

        const vector_projection = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );

        return vector_projection;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
    }
}

// vector_rejection
function vector_rejection(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!inputPointerA || !inputPointerB || !outputPointer){
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_rejection(vectorA.length, inputPointerA, inputPointerB, outputPointer);

        const vector_rejection = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );

        return vector_rejection;    
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
    }    
}

// vector_sum
function vector_sum(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_sum = vectors.vector_sum(vector.length, inputPointer);
        return vector_sum;
    } finally{
        liberation(inputPointer);
    }    
}

// vector_mean
function vector_mean(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_mean = vectors.vector_mean(vector.length, inputPointer);
        return vector_mean;
    } finally{
        liberation(inputPointer);
    }
}

// vector_max
function vector_max(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_max = vectors.vector_max(vector.length, inputPointer);
        return vector_max;
    } finally{
        liberation(inputPointer);
    }
}

// vector_min
function vector_min(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_min = vectors.vector_min(vector.length, inputPointer);
        return vector_min;
    } finally{
        liberation(inputPointer);
    }
}

// double vector_l1_norm(int size, double *vector); 
// vector_l1_norm

function vector_l1_norm(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_l1_norm = vectors.vector_l1_norm(vector.length, inputPointer);
        return vector_l1_norm;
    } finally{
        liberation(inputPointer);
    }
}

// double vector_infinity_norm(int size, double *vector);
function vector_infinity_norm(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_infinity_norm = vectors.vector_infinity_norm(vector.length, inputPointer);
        return vector_infinity_norm;
    } finally{
        liberation(inputPointer);
    }
}

// // cheks
// vector_is_zero
function vector_is_zero(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_is_zero = vectors.vector_is_zero(vector.length, inputPointer);
        return vector_is_zero;
    } finally{
        liberation(inputPointer);
    }
}

// vector_is_unit
function vector_is_unit(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_is_unit = vectors.vector_is_unit(vector.length, inputPointer);
        return vector_is_unit;
    } finally{
        liberation(inputPointer);
    }
}

// int vector_is_orthogonal(int size, double *vectorA, double *vectorB);
// vector_is_orthogonal
function vector_is_orthogonal(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB); 

    if(!inputPointerA || !inputPointerB){
        liberation(inputPointerA);
        liberation(inputPointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_is_orthogonal = vectors.vector_is_orthogonal(vectorA.length, inputPointerA, inputPointerB);
        return vector_is_orthogonal;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
    }
}

// int vector_is_parallel(int size, double *vectorA, double *vectorB);
//vector_is_parallel
function vector_is_parallel(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB);

    if(!inputPointerA ||!inputPointerB){
        liberation(inputPointerA);
        liberation(inputPointerB);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_is_parallel = vectors.vector_is_parallel(vectorA.length, inputPointerA, inputPointerB);
        return vector_is_parallel;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
    }
}

// vector_variance
function vector_variance(vector, option){
    if(!Array.isArray(vector) || (option !== 1 && option !== 0) ) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    
    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_variance = vectors.vector_variance(vector.length, inputPointer, option);
        return vector_variance;
    } finally{
        liberation(inputPointer);
    }
}

// vector_standard_deviation
function vector_standard_deviation(vector, option){
    if(!Array.isArray(vector) || (option !== 1 && option !== 0)) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);

    if(!inputPointer){
        liberation(inputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const vector_standard_deviation = vectors.vector_standard_deviation(vector.length, inputPointer, option);
        return vector_standard_deviation;
    } finally{
        liberation(inputPointer);
    }
}

// Transformations
// void vector_reverse(int size, double *vector,null*result_vectors);
// vector_reverse
function vector_reverse(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_reverse(vector.length, inputPointer, outputPointer);

        const vector_reverse = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );

        return vector_reverse;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
    
}

// vector_sort_ascending
function vector_sort_ascending(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer); 
        liberation(outputPointer); 
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_sort_ascending(vector.length, inputPointer, outputPointer);

        const vector_sort_ascending = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );

        return vector_sort_ascending;
    } finally{
        liberation(inputPointer); 
        liberation(outputPointer); 
    }
}

// vector_sort_descending
function vector_sort_descending(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_sort_descending(vector.length, inputPointer, outputPointer);

        const vector_sort_descending = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );
    
        return vector_sort_descending;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }    
}

// Products
// void vector_hadamard_product(int size, double *vectorA, double *vectorB, double *result_vectors);
// vector_hadamard_product
function vector_hadamard_product(vectorA, vectorB){
    if(!Array.isArray(vectorA) || !Array.isArray(vectorB) || vectorA.length !== vectorB.length) return NaN;

    const inputPointerA = allocateMemory(vectorA.length, vectorA);
    const inputPointerB = allocateMemory(vectorB.length, vectorB);
    const outputPointer = Module._malloc(vectorA.length * 8);

    if(!inputPointerA || !inputPointerB || !outputPointer){
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_hadamard_product(vectorA.length, inputPointerA, inputPointerB, outputPointer);

        const vector_hadamard_product = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vectorA.length
            )
        );

        return vector_hadamard_product;
    } finally{
        liberation(inputPointerA);
        liberation(inputPointerB);
        liberation(outputPointer);
    }    
}

// Element-wise operations
// void vector_abs(int size, double *vector, double *result_vectors);
// vector_abs
function vector_abs(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_abs(vector.length, inputPointer, outputPointer);

        const vector_abs = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        ); 
    
        return vector_abs
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
}

// void vector_negate(int size, double *vector, double *result_vectors);
// vector_negate
function vector_negate(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_negate(vector.length, inputPointer, outputPointer);

        const vector_negate = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );
    
        return vector_negate;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
}

// void vector_power(int size, double *vector, double exponent, double *result_vectors);
// vector_power
function vector_power(vector, exponent){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8); 

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        vectors.vector_power(vector.length, inputPointer, exponent, outputPointer);

        const vector_power = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );

        return vector_power;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }    
}

// void vector_sqrt(int size, double *vector, double *result_vectors);
// vector_sqrt
function vector_sqrt(vector){
    if(!Array.isArray(vector) || vector.length === 0) return NaN;

    const inputPointer = allocateMemory(vector.length, vector);
    const outputPointer = Module._malloc(vector.length * 8);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
    }

    try{
        vectors.vector_sqrt(vector.length, inputPointer, outputPointer);

        const vector_sqrt = Array.from(
            Module.HEAPF64.subarray(
                outputPointer / 8,
                outputPointer / 8 + vector.length
            )
        );
    
        return vector_sqrt;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
}
