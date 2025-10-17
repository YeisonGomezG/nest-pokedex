import { Module } from '@nestjs/common';
import { HttpAdapterImplementation } from './adapters/http-adapter';

@Module({
   providers: [HttpAdapterImplementation],
    exports: [HttpAdapterImplementation]
})
export class CommonModule {}
