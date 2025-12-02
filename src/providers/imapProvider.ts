import Imap from 'imap';

export class ImapProvider {
  private imap: any;

  constructor(config: {
    host: string;
    port: number;
    user: string;
    password: string;
    tls: boolean;
  }) {
    this.imap = new Imap({
      user: config.user,
      password: config.password,
      host: config.host,
      port: config.port,
      tls: config.tls,
    });
  }

  async connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.imap.once('ready', () => resolve());
      this.imap.once('error', (err: Error) => reject(err));
      this.imap.connect();
    });
  }

  async disconnect(): Promise<void> {
    this.imap.end();
  }

  async fetchUnreadEmails(): Promise<any[]> {
    throw new Error('Method not implemented');
  }
}
