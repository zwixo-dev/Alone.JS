const Module = require("../wasm/statistics.js");

let statistics;

Module.onRuntimeInitialized = () => {
  statistics = {
    mean: Module.cwrap("array_mean", "number", ["number", "number"]),
    median: Module.cwrap("array_median", "number", ["number", "number"]),
    variance: Module.cwrap("array_variance", "number", ["number", "number"]),
    stddev: Module.cwrap("array_stddev", "number", ["number", "number", "number"]),
    mode: Module.cwrap("array_mode", "number", ["number", "number"]),
    percentile: Module.cwrap("array_percentile", "number", ["number", "number", "number"]),
    quartiles: Module.cwrap("array_quartiles", "number", ["number", "number", "number"]),
    iqr: Module.cwrap("array_iqr", "number", ["number", "number"]),
    skewness: Module.cwrap("array_skewness", "number", ["number", "number", "number"]),
    kurtosis: Module.cwrap("array_kurtosis", "number", ["number", "number", "number"]),
    covariance: Module.cwrap("array_covariance", "number", ["number", "number", "number", "number"]),
    normalize: Module.cwrap("array_normalize", null, ["number", "number", "number"]),
    correlation: Module.cwrap("array_correlation", "number", ["number", "number", "number", "number"]),
    zscore: Module.cwrap("array_zscore", null, ["number", "number", "number"]),
  };



  // fast test
  const arr = [1, 2, 3, 4, 5];
  const arr_x = [1, 2, 3, 4, 5, 6, 7];
  const arr_y = [8, 9, 10, 11, 12, 13, 14];

  console.log(mean(arr));
  console.log(median(arr));
  console.log("sample variance :", variance(arr, 1));
  console.log("pop.. variance :", variance(arr, 0));
  console.log("sample stddev", stddev(arr, 1));
  console.log("pop.. stddev", stddev(arr, 0));
  console.log("mode", mode(arr));
  console.log("percentile", percentile(arr, 4));
  console.log("quartiles 0.25", quartiles(arr, 0.25));
  console.log("quartiles 0.5", quartiles(arr, 0.5));
  console.log("quartiles 0.75", quartiles(arr, 0.75));
  console.log("iqr", iqr(arr));
  console.log("sample skewness : ", skewness(arr, 1));
  console.log("pop.. skewness : ", skewness(arr, 0));
  console.log("kurtosis with sample stddev: ", kurtosis(arr, stddev(arr, 1)));
  console.log("kurtosis with pop.. stddev: ", kurtosis(arr, stddev(arr, 0)));
  console.log("sample covariance: ", covariance(arr_x, arr_y, 1));
  console.log("pop.. covariance: ", covariance(arr_x, arr_y, 0));
  console.log("normalize: ", normalize(arr));
  console.log("sample correlation :", correlation(arr_x, arr_y, 1));
  console.log("pop.. correlation :", correlation(arr_x, arr_y, 0));
  console.log("zscore : ", zscore(arr));
};



function allocateMemory(size, arr) {
  const pointer = Module._malloc(size * 8);

  Module.HEAPF64.set(arr, pointer / 8);

  return pointer;
}

function liberation(pointer) {
  Module._free(pointer);
}

// mean

function mean(arr) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;
    const pointer = allocateMemory(arr.length, arr);
    
    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const mean = statistics.mean(arr.length, pointer);
        return mean;
    } finally{
        liberation(pointer);
    }
}

// median

function median(arr) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const median = statistics.median(arr.length, pointer);

        return median;
    } finally{
        liberation(pointer);
    }
}

// variance

function variance(arr, option) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
        
    }

    try{
        const variance = statistics.variance(arr.length, pointer, option);
        
        return variance;
    } finally{
        liberation(pointer);
    }
}

// stddev

function stddev(arr, option) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const stddev = statistics.stddev(arr.length, pointer, option);

        return stddev;
    } finally{
        liberation(pointer);
    }
}

// mode

function mode(arr) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const mode = statistics.mode(arr.length, pointer);
      return mode;
    } finally{
        liberation(pointer);
    }
}

// percentile

function percentile(arr, value) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const percentile = statistics.percentile(arr.length, pointer, value);
        
        return percentile;
    } finally{
        liberation(pointer);
    }
}

// quartiles

function quartiles(arr, Q) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const quartiles = statistics.quartiles(arr.length, pointer, Q);
        
        return quartiles;
    } finally{
        liberation(pointer);
    }
}

// iqr

function iqr(arr) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const iqr = statistics.iqr(arr.length, pointer);

        return iqr;
    } finally{
        liberation(pointer);
    }
}

// skewness

function skewness(arr, option) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }
    
    try{
        const skewness = statistics.skewness(arr.length, pointer, option);
        return skewness;
    } finally{
        liberation(pointer);
    }
}

// kurtosis

function kurtosis(arr, s) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const pointer = allocateMemory(arr.length, arr);

    if(!pointer){
        liberation(pointer);
        throw new Error("Memory allocation failed");
    }

    try{
        const kurtosis = statistics.skewness(arr.length, pointer, s);
        return kurtosis;
    } finally{
        liberation(pointer);
    }
}

// covariance

function covariance(arr_x, arr_y, option) {
    if(!Array.isArray(arr_x) || !Array.isArray(arr_y) || arr_x.length !== arr_y.length ) return NaN;

    const pointer_x = allocateMemory(arr_x.length, arr_x);
    const pointer_y = allocateMemory(arr_y.length, arr_y);

    if(!pointer_x || !pointer_y){
        liberation(pointer_x);
        liberation(pointer_y);
        throw new Error("Memory allocation failed");
    }
    try{
        const covariance = statistics.covariance(
            arr_x.length,
            pointer_x,
            pointer_y,
            option,
        );
        
        return covariance;
    } finally{
        liberation(pointer_x);
        liberation(pointer_y);
    }
}

// normalize

function normalize(arr) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const inputPointer = allocateMemory(arr.length, arr);
    const outputPointer = allocateMemory(arr.length, arr);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
    }

    try{
        statistics.normalize(arr.length, inputPointer, outputPointer);

        const normalize = Array.from(
            Module.HEAPF64.subarray(
            outputPointer / 8,
            outputPointer / 8 + arr.length,
            ),
        );

        return normalize;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
}

// correlation

function correlation(arr_x, arr_y, option) {
    if(!Array.isArray(arr_x) || !Array.isArray(arr_y) || arr_x.length !== arr_y.length ) return NaN;

    const pointer_x = allocateMemory(arr_x.length, arr_x);
    const pointer_y = allocateMemory(arr_y.length, arr_y);

    if(!pointer_x || !pointer_y){
        liberation(pointer_x);
        liberation(pointer_y);
        throw new Error("Memory allocation failed");
    }

    try{
        const correlation = statistics.correlation(
            arr_x.length,
            pointer_x,
            pointer_y,
            option,
        );
    
        return correlation;
    } finally{
        liberation(pointer_x);
        liberation(pointer_y);
    }
}

// zscore

function zscore(arr) {
    if(!Array.isArray(arr) || arr.length === 0 ) return NaN;

    const inputPointer = allocateMemory(arr.length, arr);
    const outputPointer = allocateMemory(arr.length, arr);

    if(!inputPointer || !outputPointer){
        liberation(inputPointer);
        liberation(outputPointer);
        throw new Error("Memory allocation failed");
    }

    try{
        statistics.zscore(arr.length, inputPointer, outputPointer);
        const zscore = Array.from(
            Module.HEAPF64.subarray(
            outputPointer / 8,
            outputPointer / 8 + arr.length,
            ),
        );
        
        return zscore;
    } finally{
        liberation(inputPointer);
        liberation(outputPointer);
    }
}
