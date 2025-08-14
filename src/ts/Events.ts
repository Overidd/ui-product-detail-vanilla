type EventCallback<T = any> = (data: T) => void;

export class EventsProductDetail {
   private events: Record<string, EventCallback[]>;

   constructor() {
      this.events = {};
   }

   on<T = any>(eventName: string, callback: EventCallback<T>): void {
      if (!this.events[eventName]) {
         this.events[eventName] = [];
      }
      this.events[eventName].push(callback);
   }

   emit<T = any>(eventName: string, data: T): void {
      if (this.events[eventName]) {
         this.events[eventName].forEach(callback => callback(data));
      }
   }

   off<T = any>(eventName: string, callback: EventCallback<T>): void {
      if (this.events[eventName]) {
         this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
      }
   }
}
