import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";

@Processor("course-report")
export class CourseReportProcessor extends WorkerHost {
  async process(job: Job<any>) {
    console.log("Generating report for job:", job.data);
  }
}
