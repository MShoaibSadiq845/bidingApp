import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  // Public endpoint — anyone can submit a contact form
  @Post()
  async create(@Body() dto: CreateContactDto) {
    const contact = await this.contactsService.create(dto);
    return { message: 'Message sent successfully! We will get back to you soon.', contact };
  }

  // Protected — only authenticated admins should use this (frontend guards the route)
  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll() {
    return this.contactsService.findAll();
  }
}
