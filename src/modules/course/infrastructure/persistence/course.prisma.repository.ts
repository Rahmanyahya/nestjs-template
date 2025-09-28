import { PrismaService } from "../../../shared/prisma.service";
import { CourseRepository } from "../../domain/course.repository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class CoursePrismaRepository implements CourseRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.course.create({ data });
  }

  async findAll() {
    return this.prisma.course.findMany();
  }

  async delete(id: string) {
    return this.prisma.course.delete({ where: { id } });
  }
}
