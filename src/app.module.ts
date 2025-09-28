import { Module } from "@nestjs/common";
import { CourseController } from "./modules/course/presentation/rest/course.controller";
import { PrismaService } from "./shared/prisma.service";
import { CoursePrismaRepository } from "./modules/course/infrastructure/persistence/course.prisma.repository";
import { CreateCourseUseCase } from "./modules/course/application/use-cases/create-course.usecase";
import { CourseExcelExporter } from "./modules/course/infrastructure/excel/course-excel.exporter";

@Module({
  imports: [],
  controllers: [CourseController],
  providers: [
    PrismaService,
    CoursePrismaRepository,
    CreateCourseUseCase,
    CourseExcelExporter,
  ],
})
export class AppModule {}
