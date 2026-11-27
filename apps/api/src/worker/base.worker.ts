import { Worker, Job } from 'bullmq';

export abstract class BaseWorker {
  protected worker: Worker;
  protected abstract name: string;

  constructor(connection: any, name: string) {
    this.worker = new Worker(name, this.processJob.bind(this), { connection });

    this.worker.on('completed', (job) => {
      console.log(`Job ${job.id} of type ${this.name} completed successfully`);
    });

    this.worker.on('failed', (job, err) => {
      console.error(`Job ${job?.id} of type ${this.name} failed:`, err);
    });
  }

  public getWorker(): Worker {
    return this.worker;
  }

  protected abstract processJob(job: Job): Promise<any>;
}
