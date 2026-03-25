import { Injectable } from '@angular/core';

export interface Contact {
  icon: string;
  text: string;
}

export interface Skill {
  name: string;
}

export interface Language {
  name: string;
  level: string;
  percentage: number;
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface Achievement {
  title: string;
  value: string;
}

@Injectable({
  providedIn: 'root'
})
export class CvDataService {

  constructor() { }

  getContacts(): Contact[] {
    return [
      { icon: 'fas fa-phone-alt', text: '+90 541 692 36 75' },
      { icon: 'fas fa-envelope', text: 'yucelalicandan@hotmail.com' },
      { icon: 'fas fa-map-marker-alt', text: 'Ankara, Türkiye' },
      { icon: 'fab fa-github', text: 'github.com/alicanyucel' }
    ];
  }

  getSkills(): Skill[] {
    return [
      { name: '.Net Core' },
      { name: 'FastAPI' },
      { name: 'Clean Arch' },
      { name: 'Onion Arch' },
      { name: 'Angular' },
      { name: 'React' },
      { name: 'RabbitMQ' },
      { name: 'Redis' },
      { name: 'Elasticsearch' },
      { name: 'Docker' },
      { name: 'Microservices' },
      { name: 'PostgreSQL' },
      { name: 'Firebase' },
      { name: 'TypeScript' }
    ];
  }

  getLanguages(): Language[] {
    return [
      { name: 'Türkçe', level: 'Native', percentage: 100 },
      { name: 'İngilizce', level: 'Professional', percentage: 85 }
    ];
  }

  getExperience(): ExperienceItem[] {
    return [
      {
        title: 'Software Project Manager & Engineering Team Lead',
        company: 'Yuksi Limited | Ankara',
        period: '2026 — GÜNÜMÜZ',
        description: '15 kişilik multi-disipliner yazılım ekibine liderlik ederek, yuksi.com.tr ekosisteminin teknolojik dönüşümünü yönetiyorum. FastAPI ve React mimarisi üzerinde kurgulanan sistemlerin ölçeklenebilirliğini optimize ettim, teknik roadmap süreçlerini ve ekip performans metriklerini yöneterek ürün teslim hızını %30 artırdım.'
      },
      {
        title: 'Software Engineering Team Lead',
        company: 'NetCare',
        period: '2025',
        description: 'Teleradyoloji dikeyinde kritik öneme sahip sağlık platformunda 25 kişilik dev bir ekibi yönettim. Angular (Material UI) ve .NET Core mimarisi ile uçtan uca sistem tasarımı gerçekleştirdim. Teknik kararlar alarak mimari standartları belirledim ve code-review süreçleriyle kod kalitesini kurumsal seviyeye taşıdım.'
      },
      {
        title: 'Full Stack Developer',
        company: 'Inspimo Consultancy',
        period: '2024',
        description: 'Kurumsal danışmanlık projelerinde karmaşık iş mantıklarını modern mikroservis yaklaşımlarıyla çözdüm. RabbitMQ ile asenkron süreç yönetimi, Docker konteynerizasyon ve Serilog ile merkezi loglama yapılarını kurgulayarak sistem izlenebilirliğini sağladım.'
      },
      {
        title: 'Full Stack Developer',
        company: 'Tz Yazılım',
        period: '2023',
        description: 'Türkiye\'nin 81 ilinde kullanılan ve 30\'dan fazla kurumsal firmanın aktif operasyon yürüttüğü tiklagotur.com projesinde kilit rol aldım. Yüksek trafikli lojistik platformunda Angular ve .NET Core mimarisini optimize ederek operasyonel verimliliği maksimize ettim.'
      },
      {
        title: 'Intern Engineer',
        company: 'Larinsoft Bilişim (Hacettepe Teknokent)',
        period: '2021',
        description: '.NET Core Framework üzerinde MVC ve Web API projelerinde aktif rol aldım. MSSQL veritabanı tasarımı ve Angular önyüz geliştirmeleriyle profesyonel yazılım yaşam döngüsüne katkı sağladım.'
      },
      {
        title: 'Intern Engineer',
        company: 'Adinsoft (Ankara Teknokent)',
        period: '2021',
        description: 'ERP (1C:Enterprise) sistemleri üzerinde İK, Bordro, Finans ve Admin modüllerinin geliştirilmesine teknik katkı vererek kurumsal süreç yönetimini deneyimledim.'
      },
      {
        title: 'Junior Full Stack Developer',
        company: 'Artarda Teknoloji',
        period: '2020',
        description: '.NET Core MVC projeleri, SQL Server veri yönetimi ve Angular tabanlı ön yüz geliştirme. CRUD işlemleri ve raporlama modüllerinin tasarlanması ve devreye alınması.'
      }
    ];
  }

  getEducation(): EducationItem[] {
    return [
      {
        degree: 'Bilgisayar Mühendisliği',
        institution: 'Selçuk Üniversitesi | Konya',
        period: '2016 — 2021'
      },
      {
        degree: 'İktisat',
        institution: 'Anadolu Üniversitesi',
        period: '2020 — 2022'
      }
    ];
  }

  getAchievements(): Achievement[] {
    return [
      { title: 'GitHub Commit', value: '1400+ commit' },
      { title: 'Projeler', value: '500+ proje' },
      { title: 'Repo', value: '600+ GitHub reposu' },
      { title: 'Full Stack Projeler', value: '500+ web & mobil proje' }
    ];
  }

  getProfile() {
    return {
      name: 'ALİ CAN YÜCEL',
      title: 'Engineering Team Lead',
      summary: '8+ yıllık profesyonel deneyimle, 630\'dan fazla projede teknik mükemmeliyeti hedefledim. Karmaşık iş problemlerini yüksek performanslı mimarilerle çözmeyi ilke edinmiş, Agile metodolojileriyle büyük ekipleri yöneten bir teknoloji lideriyim.',
      image: 'https://avatars.githubusercontent.com/u/32604562?v=4',
      status: 'ENGINEERING TEAM LEAD',
      gitRank: { rank: '#82', percentage: 99, description: '125,000 yazılımcı arasında ilk %0.01 dilim.' }
    };
  }
}
