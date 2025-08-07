import { Sign } from "crypto";
import { AppWindowIcon, CodeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import SignInForm from "./components/sign-in-form";

const Authentication = async () => {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 p-5">
      <Tabs defaultValue="sign-in">
        <TabsList>
          <TabsTrigger value="sign-in">Entrar</TabsTrigger>
          <TabsTrigger value="sign-up">Criar conta</TabsTrigger>
        </TabsList>
        <TabsContent value="sign-in">
          <SignInForm />
        </TabsContent>
        <TabsContent value="sign-up">
          <Card>
            <CardHeader>
              <CardTitle>Criar Conta</CardTitle>
              <CardDescription>
                Crie uma conta para começar a usar nossos serviços.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-current">Nome Completo</Label>
                <Input
                  id="tabs-demo-current"
                  type="name"
                  placeholder="Digite seu nome completo"
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-new">Email</Label>
                <Input
                  id="tabs-demo-new"
                  type="email"
                  placeholder="Digite um email valido"
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="tabs-demo-password">Senha</Label>
                <Input
                  id="tabs-demo-password"
                  type="password"
                  placeholder="Digite uma senha"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save password</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Authentication;
