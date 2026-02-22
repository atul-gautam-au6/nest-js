import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService {
  constructor(private configService: ConfigService) {}

  getDatabaseInfo() {
    return {
      host: this.configService.get<string>('database.host'),
      port: this.configService.get<number>('database.port'),
      dbName: this.configService.get<string>('database.name'),
    };
  }

  getAppInfo() {
    return {
      port: this.configService.get<number>('app.port'),
      env: this.configService.get<string>('app.environment'),
      prefix: this.configService.get<string>('app.apiPrefix'),
    };
  }

  findAll() {
    return [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' },
    ];
  }
}
