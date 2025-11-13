import { Component, OnInit, OnDestroy, HostListener, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Plano {
  nome: string;
  preco: string;
  descricao: string;
  beneficios: string[];
  destaque: boolean;
}

interface Modalidade {
  nome: string;
  descricao: string;
  icone: string;
  image: string;
}

interface Horario {
  dia: string;
  horario: string;
}

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent implements OnInit, OnDestroy {
  menuOpen = false;
  whatsappNumber = '5579991744100';
  
  // Form
  contatoForm: FormGroup;
  enviando = false;
  planoSelecionado: string = '';

  // Toast
  mostrarToast = false;
  toastTipo: 'success' | 'error' | 'warning' = 'success';
  toastTitulo = '';
  toastMensagem = '';
  toastTimeout: any;

  // Planos
  planos: Plano[] = [
    {
      nome: 'Mensal',
      preco: 'R$ 99',
      descricao: 'Ideal para começar',
      beneficios: [
        'Acesso a todas as modalidades',
        'Musculação livre',
        'Vestiários climatizados',
        'Avaliação física inicial'
      ],
      destaque: false
    },
    {
      nome: 'Trimestral',
      preco: 'R$ 89',
      descricao: 'Mais popular',
      beneficios: [
        'Tudo do plano mensal',
        'Desconto de 10%',
        'Treino personalizado',
        '1 aula experimental de dança',
        'Suporte nutricional básico'
      ],
      destaque: true
    },
    {
      nome: 'Semestral',
      preco: 'R$ 79',
      descricao: 'Melhor custo-benefício',
      beneficios: [
        'Tudo do plano trimestral',
        'Desconto de 20%',
        'Acompanhamento mensal',
        'Acesso a todas as aulas',
        'Consultoria nutricional completa'
      ],
      destaque: false
    },
    {
      nome: 'Anual',
      preco: 'R$ 69',
      descricao: 'Máximo compromisso',
      beneficios: [
        'Tudo do plano semestral',
        'Desconto de 30%',
        'Personal trainer mensal',
        'Avaliação física trimestral',
        'Acesso VIP aos eventos',
        'Kit exclusivo FitPower'
      ],
      destaque: false
    }
  ];

  // Modalidades
  modalidades: Modalidade[] = [
    {
      nome: 'Musculação',
      descricao: 'Equipamentos modernos e treinos personalizados para todos os níveis',
      icone: '💪',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
    },
    {
      nome: 'Fit Dance',
      descricao: 'Dança fitness com coreografias animadas e queima de calorias garantida',
      icone: '💃',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop'
    },
    {
      nome: 'Karatê',
      descricao: 'Arte marcial tradicional para disciplina, defesa pessoal e condicionamento',
      icone: '🥋',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=400&fit=crop'
    },
    {
      nome: 'Yoga',
      descricao: 'Práticas de yoga para flexibilidade, equilíbrio e bem-estar mental',
      icone: '🧘',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop'
    },
    {
      nome: 'CrossFit',
      descricao: 'Treinos funcionais de alta intensidade para força e resistência',
      icone: '🏋️',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop'
    },
    {
      nome: 'Spinning',
      descricao: 'Aulas de ciclismo indoor com música motivadora e instrutores especializados',
      icone: '🚴',
      image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&h=400&fit=crop'
    },
    {
      nome: 'Pilates',
      descricao: 'Exercícios para fortalecimento do core, postura e flexibilidade',
      icone: '🤸',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop'
    },
    {
      nome: 'Boxe',
      descricao: 'Treino de boxe para condicionamento cardiovascular e técnica de luta',
      icone: '🥊',
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&h=400&fit=crop'
    },
    {
      nome: 'Natação',
      descricao: 'Aulas de natação em piscina aquecida para todos os níveis',
      icone: '🏊',
      image: 'https://images.unsplash.com/photo-1600965962102-9d260a71890d?w=600&h=400&fit=crop'
    }
  ];

  // Horários
  horarios: Horario[] = [
    { dia: 'Segunda a Sexta', horario: '06:00 - 22:00' },
    { dia: 'Sábados', horario: '08:00 - 18:00' },
    { dia: 'Domingos', horario: '09:00 - 14:00' },
    { dia: 'Feriados', horario: '09:00 - 13:00' }
  ];

  constructor(private fb: FormBuilder) {
    this.contatoForm = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
      idade: ['', [Validators.required, Validators.min(14)]],
      plano: ['', Validators.required],
      mensagem: ['']
    });
  }

  ngOnInit() {
    this.setupScrollAnimations();
  }

  ngOnDestroy() {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const scrollElements = document.querySelectorAll('.scroll-animate');
    scrollElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('visible');
      }
    });
  }

  setupScrollAnimations(): void {
    setTimeout(() => this.onWindowScroll(), 100);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  selecionarPlano(nomePlano: string) {
    this.planoSelecionado = nomePlano;
    this.contatoForm.patchValue({ plano: nomePlano });
    
    // Scroll para o formulário
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }

    this.mostrarNotificacao(
      'Plano Selecionado!',
      `Você selecionou o plano ${nomePlano}. Preencha o formulário abaixo.`,
      'success'
    );
  }

  enviarFormulario() {
    if (this.contatoForm.invalid) {
      Object.keys(this.contatoForm.controls).forEach(key => {
        this.contatoForm.get(key)?.markAsTouched();
      });
      this.mostrarNotificacao(
        'Campos Obrigatórios',
        'Por favor, preencha todos os campos obrigatórios.',
        'error'
      );
      return;
    }

    this.enviando = true;

    const { nome, email, telefone, idade, plano, mensagem } = this.contatoForm.value;
    
    // Encontrar informações do plano selecionado
    const planoInfo = this.planos.find(p => p.nome === plano);
    const precoPlano = planoInfo ? planoInfo.preco : '';

    const mensagemWhatsApp = `*💪 Nova Matrícula - FitPower Academia*%0A%0A` +
      `*📋 Dados do Cliente:*%0A` +
      `*Nome:* ${nome}%0A` +
      `*Email:* ${email}%0A` +
      `*Telefone:* ${telefone}%0A` +
      `*Idade:* ${idade} anos%0A%0A` +
      `*🎯 Plano Escolhido:* ${plano}%0A` +
      `*💰 Valor:* ${precoPlano}/mês%0A%0A` +
      (mensagem ? `*💬 Mensagem:* ${mensagem}%0A%0A` : '') +
      `_Aguardo contato para finalizar matrícula!_`;

    window.open(`https://wa.me/${this.whatsappNumber}?text=${mensagemWhatsApp}`, '_blank');

    setTimeout(() => {
      this.enviando = false;
      this.contatoForm.reset();
      this.planoSelecionado = '';
      this.mostrarNotificacao(
        'Enviado com Sucesso! 🎉',
        'Em breve entraremos em contato via WhatsApp para finalizar sua matrícula.',
        'success'
      );
    }, 1000);
  }

  abrirWhatsApp(mensagem: string = 'Olá! Gostaria de saber mais sobre os planos e modalidades da FitPower Academia.') {
    const mensagemCodificada = encodeURIComponent(mensagem);
    window.open(`https://wa.me/${this.whatsappNumber}?text=${mensagemCodificada}`, '_blank');
  }

  verLocalizacao() {
    // Alterar para o endereço real da academia
    const endereco = 'Avenida Principal, 1000 - Centro';
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`, '_blank');
  }

  mostrarNotificacao(titulo: string, mensagem: string, tipo: 'success' | 'error' | 'warning' = 'success'): void {
    this.toastTitulo = titulo;
    this.toastMensagem = mensagem;
    this.toastTipo = tipo;
    this.mostrarToast = true;

    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = setTimeout(() => {
      this.fecharToast();
    }, 4000);
  }

  fecharToast(): void {
    this.mostrarToast = false;
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
  }
}
