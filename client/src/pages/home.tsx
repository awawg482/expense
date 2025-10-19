import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertExpenseSchema, type InsertExpense, type Expense } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Utensils, Truck, FileText, MoreHorizontal, Trash2, Plus, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

const categoryConfig = {
  Food: { icon: Utensils, color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" },
  Transport: { icon: Truck, color: "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400" },
  Bills: { icon: FileText, color: "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400" },
  Other: { icon: MoreHorizontal, color: "bg-gray-500/10 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400" },
} as const;

export default function Home() {
  const { toast } = useToast();

  const { data: expenses = [], isLoading } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  const form = useForm<InsertExpense>({
    resolver: zodResolver(insertExpenseSchema),
    defaultValues: {
      amount: 0,
      category: "Food",
      description: "",
      date: new Date(),
    },
  });

  const addExpenseMutation = useMutation({
    mutationFn: async (data: InsertExpense) => {
      return await apiRequest("POST", "/api/expenses", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      form.reset({
        amount: 0,
        category: "Food",
        description: "",
        date: new Date(),
      });
      toast({
        title: "Expense added",
        description: "Your expense has been recorded successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add expense. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/expenses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      toast({
        title: "Expense deleted",
        description: "The expense has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete expense. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertExpense) => {
    addExpenseMutation.mutate(data);
  };

  const total = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Wallet className="h-5 w-5 text-primary" data-testid="icon-wallet" />
            </div>
            <h1 className="text-2xl font-semibold text-foreground" data-testid="text-app-title">
              Expense Tracker
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Track your daily expenses and manage your spending
          </p>
        </div>

        {/* Total Summary Card */}
        <Card className="mb-8 border-card-border">
          <CardHeader className="space-y-1 pb-4">
            <CardDescription className="text-xs font-medium uppercase tracking-wide">
              Total Spending
            </CardDescription>
            <CardTitle className="text-3xl font-medium font-mono" data-testid="text-total-amount">
              ${total.toFixed(2)}
            </CardTitle>
          </CardHeader>
        </Card>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
          {/* Add Expense Form */}
          <Card className="md:col-span-2 border-card-border">
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg font-medium">Add Expense</CardTitle>
              <CardDescription className="text-sm">
                Record a new expense
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium uppercase tracking-wide">
                          Amount
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                              $
                            </span>
                            <Input
                              type="number"
                              step="0.01"
                              placeholder="0.00"
                              className="pl-7 font-mono"
                              data-testid="input-amount"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium uppercase tracking-wide">
                          Category
                        </FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.keys(categoryConfig).map((cat) => {
                              const Icon = categoryConfig[cat as keyof typeof categoryConfig].icon;
                              return (
                                <SelectItem key={cat} value={cat}>
                                  <div className="flex items-center gap-2">
                                    <Icon className="h-4 w-4" />
                                    <span>{cat}</span>
                                  </div>
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium uppercase tracking-wide">
                          Description
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Coffee, lunch, groceries..."
                            data-testid="input-description"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium uppercase tracking-wide">
                          Date
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            data-testid="input-date"
                            value={field.value instanceof Date ? format(field.value, 'yyyy-MM-dd') : ''}
                            onChange={(e) => field.onChange(new Date(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={addExpenseMutation.isPending}
                    data-testid="button-add-expense"
                  >
                    {addExpenseMutation.isPending ? (
                      "Adding..."
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Expense
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Expense List */}
          <Card className="md:col-span-3 border-card-border">
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg font-medium">Recent Expenses</CardTitle>
              <CardDescription className="text-sm">
                {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'} recorded
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-16 bg-muted/50 rounded-md animate-pulse" />
                  ))}
                </div>
              ) : expenses.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted/50 mb-4">
                    <Wallet className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium text-foreground mb-1">No expenses yet</p>
                  <p className="text-sm text-muted-foreground">
                    Add your first expense to get started
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {expenses.map((expense) => {
                    const Icon = categoryConfig[expense.category as keyof typeof categoryConfig].icon;
                    const colorClass = categoryConfig[expense.category as keyof typeof categoryConfig].color;

                    return (
                      <div
                        key={expense.id}
                        className="flex items-center gap-4 p-4 rounded-md border border-border hover-elevate"
                        data-testid={`expense-item-${expense.id}`}
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-md ${colorClass}`}>
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm font-medium text-foreground truncate">
                              {expense.description || expense.category}
                            </p>
                            <Badge variant="secondary" className="text-xs no-default-hover-elevate no-default-active-elevate">
                              {expense.category}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(expense.date), 'MMM dd, yyyy')}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <p className="text-base font-medium font-mono text-foreground" data-testid={`text-amount-${expense.id}`}>
                            ${parseFloat(expense.amount).toFixed(2)}
                          </p>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteExpenseMutation.mutate(expense.id)}
                            disabled={deleteExpenseMutation.isPending}
                            data-testid={`button-delete-${expense.id}`}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
