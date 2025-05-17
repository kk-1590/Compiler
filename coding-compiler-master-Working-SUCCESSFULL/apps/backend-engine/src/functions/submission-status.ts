import { encodeBase64String, encodeFileBase64String, getSuccessExecutionStatus, getSuccessExecutionTime } from '../functions';
import { ExecutionStatus } from '@prisma/client';

async function handleCompilationErrorResponse(resultPath : string) : Promise<string>
{
  console.log(resultPath);
  const compilationError: string = await encodeFileBase64String(resultPath, "compilation_error.out");
  return compilationError;
}

async function handleSuccessExecutionResponse(resultPath : string) : Promise<{ executionStatus: ExecutionStatus[], executionTime: string[], executionOutput: string[] }>
{
  console.log(resultPath);
  const executionStatus : ExecutionStatus[] = await getSuccessExecutionStatus(resultPath);
  const executionTime   : string[] = await getSuccessExecutionTime(resultPath);
  const executionOutput : string[] = [];
  for (let i = 0; i < executionStatus.length; i++) {
    if ((executionStatus[i] == ExecutionStatus.SUCCESSFUL_EXECUTION) || (executionStatus[i] == ExecutionStatus.RUNTIME_ERROR)) {
      const encodeOutput: string = await encodeFileBase64String(resultPath, `output${i + 1}.out`);
      executionOutput.push(encodeOutput);
    }
    else if((executionStatus[i] == ExecutionStatus.EXIT_CODE_136)){
      const out:string = "Runtime Error: Your program encountered a floating-point exception, such as division by zero or invalid arithmetic operation, causing it to terminate unexpectedly.";
      executionOutput.push(btoa(out));
    }
    else if((executionStatus[i] == ExecutionStatus.EXIT_CODE_134)){
      const out:string = "Runtime Error: Your program was aborted due to a critical failure such as an uncaught exception, assertion failure, or other fatal error detected during execution. This can happen because of out-of-range access, invalid operations, failed assertions, or abrupt termination by the runtime environment.";
      executionOutput.push(encodeBase64String(out));
    }
    else if((executionStatus[i] == ExecutionStatus.EXIT_CODE_137)){
      const out:string = "Execution Terminated: Your program was forcefully killed by the system, likely due to exceeding memory limits or manual termination. Please check your code for excessive memory usage.";
      executionOutput.push(btoa(out));
    }
    else if((executionStatus[i] == ExecutionStatus.EXIT_CODE_139)){
      const out:string = "Runtime Error: Your program crashed due to invalid memory access (segmentation fault). This can happen because of null pointer dereferencing, out-of-bounds array access, use of freed memory, stack overflow, or other memory-related errors.";
      executionOutput.push(btoa(out));
    }
    else if((executionStatus[i] == ExecutionStatus.EXIT_CODE_153)){
      const out:string = "File size limit exceeded: Your program generated output exceeding the allowed file size limit and was terminated by the system.";
      executionOutput.push(btoa(out));
    }
    else if((executionStatus[i] == ExecutionStatus.MEMORY_LIMIT_EXCEEDED)){
      const out:string = "Memory limit exceeded: Your program used more memory than the allowed limit and was terminated by the system.";
      executionOutput.push(btoa(out));
    }
    else if((executionStatus[i] == ExecutionStatus.TIME_LIMIT_EXCEEDED)){
      const out:string = "Time limit exceeded: Your program took too long to execute and was terminated by the system.";
      executionOutput.push(btoa(out));
    }
    else if((executionStatus[i] == ExecutionStatus.OUTPUT_LIMIT_EXCEEDED)){
      const out:string = "Output limit exceeded: Your program generated more output than the allowed limit and was terminated by the system.";
      executionOutput.push(btoa(out));
    }
    
    else {      
      const ecout : string = await encodeFileBase64String(resultPath,`status.out`);
      executionOutput.push(ecout);      
    }
  }
  return { executionStatus, executionTime, executionOutput };
}

export {handleCompilationErrorResponse, handleSuccessExecutionResponse}