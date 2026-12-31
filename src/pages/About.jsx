
import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  BriefcaseBusiness,
  ShieldCheck,
  Coins,
  Target,
  Rocket,
  CheckCircle2,
  ArrowRight,
  HandCoins,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";

const About = () => {
  const roles = [
    {
      icon: Users,
      title: "Worker",
      description:
        "Explore available micro-tasks, complete assignments, submit your work for review, and earn coins for approved submissions.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: BriefcaseBusiness,
      title: "Buyer",
      description:
        "Create tasks, purchase coins, hire workers, review submissions, and manage your task campaigns from one dashboard.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: ShieldCheck,
      title: "Admin",
      description:
        "Manage users, monitor platform activities, control task listings, and maintain a safe and reliable earning environment.",
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  const features = [
    {
      icon: Coins,
      title: "Earn Real Rewards",
      description:
        "Complete tasks and collect coins for every approved submission.",
    },
    {
      icon: ClipboardCheck,
      title: "Simple Task Management",
      description:
        "Create, explore, submit, and manage tasks through an organized dashboard.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Platform",
      description:
        "Role-based access and secure authentication help protect user accounts.",
    },
    {
      icon: TrendingUp,
      title: "Flexible Opportunities",
      description:
        "Discover different micro-task opportunities and work at your own pace.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create an Account",
      description:
        "Register as a Worker or Buyer and get started with your platform account.",
    },
    {
      number: "02",
      title: "Explore or Create Tasks",
      description:
        "Workers find available tasks while Buyers publish tasks for others.",
    },
    {
      number: "03",
      title: "Complete and Review",
      description:
        "Workers submit proof of completion, and Buyers review their submissions.",
    },
    {
      number: "04",
      title: "Earn and Withdraw",
      description:
        "Receive coins for approved work and request withdrawals when eligible.",
    },
  ];

  return (
    <main className="bg-white text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="mx-auto max-w-7xl px-5 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-5 inline-block rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold text-emerald-700">
              About Our Platform
            </span>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Small Tasks.
              <span className="block text-emerald-600">
                Meaningful Earnings.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              We are building a smarter way to connect people who need tasks
              completed with people who want to earn. Discover opportunities,
              complete meaningful work, and turn your efforts into rewards.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
              >
                Get Started <ArrowRight size={18} />
              </Link>

              <Link
                to="/task-list"
                className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600"
              >
                Explore Tasks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Who We Are
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            Making Online Earning Simple and Accessible
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Our Micro-Task and Earning Platform provides an opportunity for
            individuals to earn rewards by completing small online tasks.
            At the same time, businesses and individuals can find workers
            to complete their everyday digital tasks.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Whether you want to earn extra coins through simple assignments
            or need help getting your work done, our platform brings both
            sides together in one convenient place.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Easy registration and user-friendly experience",
              "Transparent task submission and approval process",
              "Organized dashboards for every user role",
              "Flexible earning and withdrawal opportunities",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-1 shrink-0 text-emerald-600"
                  size={20}
                />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-emerald-50 p-6 md:p-10">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
              alt="People collaborating on digital projects"
              className="h-80 w-full rounded-2xl object-cover md:h-96"
            />

            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <Target className="text-emerald-600" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Our Mission
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Connecting opportunities with people.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
              Our Community
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              One Platform, Three Roles
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Our platform is designed around three different user roles,
              each with dedicated features and responsibilities.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => {
              const Icon = role.icon;

              return (
                <div
                  key={role.title}
                  className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className={`mb-6 inline-flex rounded-2xl p-4 ${role.color}`}
                  >
                    <Icon size={30} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {role.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {role.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Why Choose Us
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Everything You Need in One Place
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 p-6 transition hover:border-emerald-300 hover:shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <Icon size={26} />
                </div>

                <h3 className="font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-emerald-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-300">
              Getting Started
            </span>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              How Our Platform Works
            </h2>

            <p className="mt-4 text-emerald-100/70">
              Four simple steps to start your journey.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:bg-white/10"
              >
                <span className="text-4xl font-extrabold text-emerald-400">
                  {step.number}
                </span>

                <h3 className="mt-6 text-lg font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-emerald-100/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-16 text-center text-white md:px-16">
          <div className="mb-5 flex justify-center">
            <div className="rounded-2xl bg-white/15 p-4">
              <Rocket size={36} />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Ready to Turn Your Time into Rewards?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-emerald-50">
            Join our growing community, discover new opportunities,
            and start your micro-task earning journey today.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-emerald-700 transition hover:bg-emerald-50"
          >
            Join Our Platform <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
