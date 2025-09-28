import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { multerConfig } from "../../infrastructure/uploader/multer.adapter";
import { ZodValidationPipe } from "../../../shared/validators/zod.pipe";
import { CreateCourseSchema } from "../../application/dto/create-course.dto";
import { CreateCourseUseCase } from "../../application/use-cases/create-course.usecase";
import { CourseExcelExporter } from "../../infrastructure/excel/course-excel.exporter";

@Controller("courses")
export class CourseController {
  constructor(
    private readonly createCourse: CreateCourseUseCase,
    private readonly exporter: CourseExcelExporter,
  ) {}

  @Post()
  async create(@Body(new ZodValidationPipe(CreateCourseSchema)) body: any) {
    return this.createCourse.execute(body);
  }

  @Post("upload")
  @UseInterceptors(FileInterceptor("file", multerConfig))
  async upload(@UploadedFile() file: Express.Multer.File) {
    return { filename: file.filename };
  }

  @Get("export")
  async export() {
    const buffer = await this.exporter.export([
      { id: "1", title: "NestJS 101", description: "Intro course" },
    ]);
    return buffer;
  }
}
